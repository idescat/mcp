---
name: trend
description: Show how an Idescat indicator has changed over time for a territory, with a chart
argument-hint: <indicator> in <territory>, e.g. "GDP in Catalonia", "unemployment in Barcelona"
---

The user wants a time series for: $ARGUMENTS

Follow the `workflow` skill:

1. Identify the best matching statistic (`get_idescat_stats`), checking `datasets` and that `geo` includes the territorial level needed.
2. Pick the most suitable table, then fetch its metadata for the right `geo`. Read the dimensions and categories, and choose the headline measure (for example the total, with no breakdown by sex or age) unless the user asked for a breakdown. If the choice is not obvious, state the assumption you made.
3. Check `size` stays under 20,000 cells, filter by territory and, if needed, limit the periods, then fetch the data. Read the values using the `jsonstat` skill, keeping `null` values as gaps and noting any `status` flags such as provisional data.
4. Present the series as a compact table with the periods and values, plus a line chart when a chart tool is available. Add two or three plain sentences on the overall direction and the total change. Never compute the change yourself: request it from the server with `derive` (`{"percent_change": "<first period>"}` or `{"difference": "<first period>"}`) and report the value it returns.
5. Give the source table link and mention the unit of measure from the metadata.
