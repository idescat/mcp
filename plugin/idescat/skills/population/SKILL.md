---
name: population
description: Show the population of a place in Catalonia (Catalonia, province, comarca or municipality)
---

The user wants population figures for a place in Catalonia (for example Girona, Garrotxa or Catalonia), optionally for a given year or as an evolution over time.

Follow the `workflow` skill:

1. Work out the territorial level of the place named (`cat`, `prov`, `com`, `mun`). If the name is ambiguous (for example a municipality and a comarca share a name), say so and ask which one is meant.
2. Use the CENSPH statistic by default, or EP if the user asks for half-yearly data. Never use PMH unless the user explicitly asks.
3. List its tables and pick the one that gives total population by territory. Check that its `geo` list includes the level you need.
4. Fetch the table metadata for that `geo`, check the cell count (`size`) stays under 20,000, then fetch the data filtered to the requested territory and period. Without a year, use the latest period only (`last: 1`). If the user said "evolution", use a longer window such as the last 10 periods.
5. Present the answer as a short Markdown table or sentence, with the reference period, and the link to the source table.

Every number must come from a tool call in this conversation. If the data cannot be retrieved, say so and give the table link instead.
