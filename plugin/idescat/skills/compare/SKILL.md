---
name: compare
description: Compare an Idescat indicator across several territories (comarques, municipalities, provinces)
argument-hint: <indicator> for <territory A>, <territory B>, ... e.g. "population for Barcelona, Girona, Lleida"
---

The user wants a comparison for: $ARGUMENTS

Follow the `workflow` skill:

1. Identify the statistic and table that give the indicator. All territories must be available at the same territorial level (`geo`); if they are at different levels (for example a municipality and a comarca), say so and compare them only if a common level can be justified.
2. Fetch the table metadata for that `geo` and find the territory dimension and the category codes of each named place. If a name is ambiguous, ask.
3. Check `size` stays under 20,000 cells. Fetch the data filtered to the chosen territories and to the latest period (`last: 1`) unless the user asked for another period.
4. Present a Markdown table with one row per territory, ordered from highest to lowest value, and add a bar chart when a chart tool is available. If the indicator is an absolute count and territories differ greatly in size, mention that a rate or per-capita measure may be fairer, and offer to look for one.
5. Give the reference period, the unit, and the link to the source table.

Never rank or give values that were not returned by a tool call in this conversation.
