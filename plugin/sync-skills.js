#!/usr/bin/env node
// Keeps the plugin's copies of the agent skills in sync with the published ones.
//   node plugin/sync-skills.js           copy the skills into plugin/idescat/skills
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

if (check && stale.length) {
	console.error(`Out of sync: ${stale.join(", ")}. Run: node plugin/sync-skills.js`);
	process.exit(1);
}
console.log(stale.length ? `Synced: ${stale.join(", ")}` : "Skills are in sync");

if (zip && !check) {
	const
		out = path.join(__dirname, "idescat-plugin.zip"),
		win = process.platform === "win32",
		// Windows ships bsdtar, which writes ZIP; elsewhere use Info-ZIP
		cmd = win ? path.join(process.env.SystemRoot || "C:\Windows", "System32", "tar.exe") : "zip",
		cmdArgs = win ? ["-a", "-c", "-f", out, "idescat"] : ["-r", "-q", "-X", out, "idescat"]
	;
	fs.rmSync(out, { force: true });
	execFileSync(cmd, cmdArgs, { cwd: __dirname, stdio: "inherit" });
	console.log(`Built ${path.relative(root, out)}`);
}
