#!/usr/bin/env node
// Keeps the plugin's copies of the agent skills and the Claude manifests in sync
// with the published skills and the Agent Plugins manifests.
//   node plugin/sync-skills.js           copy the skills into plugin/idescat/skills and regenerate the Claude manifests
//   node plugin/sync-skills.js --check   fail (exit 1) if any copy differs; writes nothing
//   node plugin/sync-skills.js --zip     sync, then build plugin/idescat-plugin.zip for a release
const
	fs = require("fs"),
	path = require("path"),
	{ execFileSync } = require("child_process"),
	skills = ["workflow", "jsonstat"],
	pluginDir = path.join(__dirname, "idescat"),
	root = path.dirname(__dirname),
	args = process.argv.slice(2),
	check = args.includes("--check"),
	zip = args.includes("--zip"),
	// Skills live at the repository root on GitHub and under taules/ in the website tree
	findSource = name => [path.join(root, name), path.join(root, "taules", name)]
		.map(dir => path.join(dir, "SKILL.md"))
		.find(file => fs.existsSync(file)),
	normalize = text => text.replace(/\r\n/g, "\n"),
	writeText = (file, text) => {
		if (fs.existsSync(file) && normalize(fs.readFileSync(file, "utf8")) === text) {
			return;
		}
		stale.push(path.relative(pluginDir, file).split(path.sep).join("/"));
		if (!check) {
			fs.mkdirSync(path.dirname(file), { recursive: true });
			fs.writeFileSync(file, text);
		}
	},
	// The Claude plugin manifest is derived from the Agent Plugins one:
	// drop "$schema"/"extensions" and insert "displayName" after "name"
	claudePluginManifest = source => {
		const
			out = {}
		;
		for (const [key, value] of Object.entries(source)) {
			if (key === "$schema" || key === "extensions") {
				continue;
			}
			out[key] = value;
			if (key === "name") {
				out.displayName = "Idescat";
			}
		}
		return JSON.stringify(out, null, 2) + "\n";
	},
	// The Claude MCP config is derived from the Agent Plugins one:
	// drop "$schema" and write "http" for "streamable-http" servers
	claudeMcpConfig = source => {
		const
			out = {}
		;
		for (const [key, value] of Object.entries(source)) {
			if (key === "$schema") {
				continue;
			}
			out[key] = value;
		}
		for (const server of Object.values(out.mcpServers || {})) {
			if (server.type === "streamable-http") {
				server.type = "http";
			}
		}
		return JSON.stringify(out, null, 2) + "\n";
	},
	stale = []
;

for (const name of skills) {
	const
		source = findSource(name),
		target = path.join(pluginDir, "skills", name, "SKILL.md")
	;
	if (!source) {
		console.error(`Source skill not found: ${name}/SKILL.md`);
		process.exit(2);
	}
	if (fs.existsSync(target) && fs.readFileSync(source).equals(fs.readFileSync(target))) {
		continue;
	}
	stale.push(name);
	if (!check) {
		fs.mkdirSync(path.dirname(target), { recursive: true });
		fs.copyFileSync(source, target);
	}
}

writeText(
	path.join(pluginDir, ".claude-plugin", "plugin.json"),
	claudePluginManifest(JSON.parse(fs.readFileSync(path.join(pluginDir, "plugin.json"), "utf8")))
);
writeText(
	path.join(pluginDir, ".mcp.json"),
	claudeMcpConfig(JSON.parse(fs.readFileSync(path.join(pluginDir, "mcp.json"), "utf8")))
);

if (check && stale.length) {
	console.error(`Out of sync: ${stale.join(", ")}. Run: node plugin/sync-skills.js`);
	process.exit(1);
}
console.log(stale.length ? `Synced: ${stale.join(", ")}` : "Skills and Claude manifests are in sync");

if (zip && !check) {
	const
		out = path.join(__dirname, "idescat-plugin.zip"),
		win = process.platform === "win32",
		// Windows ships bsdtar, which writes ZIP; elsewhere use Info-ZIP
		cmd = win ? path.join(process.env.SystemRoot || "C:\\Windows", "System32", "tar.exe") : "zip",
		cmdArgs = win ? ["-a", "-c", "-f", out, "idescat"] : ["-r", "-q", "-X", out, "idescat"]
	;
	fs.rmSync(out, { force: true });
	execFileSync(cmd, cmdArgs, { cwd: __dirname, stdio: "inherit" });
	console.log(`Built ${path.relative(root, out)}`);
}
