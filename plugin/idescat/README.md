# Idescat

Query the official statistics of Catalonia, published by Idescat (Institut d'Estadística de Catalunya), directly from a conversation with Claude. The plugin bundles a connector to the public Idescat MCP server together with skills that teach Claude how to use it correctly.

## What's inside

- **Connector `idescat`**: the remote MCP server at `https://api.idescat.cat/mcp`. Its read-only tools list statistics and tables, return table metadata and JSON-stat data, and render ready-made Markdown tables.
- **Skill `workflow`**: how to choose a statistic and territorial level, fetch metadata before data, stay under the 20,000-cell limit with filters, and always cite the source table.
- **Skill `jsonstat`**: how to read JSON-stat 2.0 datasets (row-major order, stride and offset arithmetic, `null` and `status` handling).
- **Task skills**, which you can also run as commands: `/idescat:find` (which statistics cover a topic), `/idescat:population` (population of a place), `/idescat:trend` (an indicator over time, with a chart), `/idescat:compare` (an indicator across territories) and `/idescat:table` (what a statistic or table contains). Claude also applies them on its own when the task fits.

## Use it

Add the plugin, then connect the Idescat connector from the plugin's Connectors tab. No sign-in is needed because the data is public. Then ask questions such as "What is the population of each comarca in Catalonia?" or "How has unemployment evolved in Barcelona in the last years?". Statistic and table labels are in Catalan.

## Data

Your questions are turned into read-only queries to `api.idescat.cat`, which returns public statistics. The plugin stores nothing itself and needs no API key.

## Credits and licence

The MCP server and skills come from https://github.com/idescat/mcp. The repository is under the MIT licence, and the `workflow` and `jsonstat` skills carry a CC BY 4.0 licence with author `idescat` in their frontmatter, which this plugin preserves.
