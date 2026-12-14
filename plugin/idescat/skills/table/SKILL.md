---
name: table
description: Explain what an Idescat statistic or table contains before downloading any data
---

The user wants to explore what an Idescat statistic (by acronym, for example censph) or one of its tables contains.

Follow the `workflow` skill:

1. If only a statistic acronym is given, get its information (`get_idescat_stat`) and list its tables (`get_idescat_stat_tables`). Show each table's identifier and title, and recommend which one to look at first.
2. If a table is also given, fetch its available territorial divisions (`get_table_geo`) and its metadata (`get_table_metadata`) for the most relevant `geo`.
3. Summarise in plain language: what the table measures and its unit, its dimensions with a few example categories each, the periods covered, the territorial levels available, and the total number of cells (the product of `size`), saying whether it fits under the 20,000-cell limit or needs filters.
4. Suggest two or three concrete questions that the table can answer, and offer to fetch the data for one of them.
5. Refer to tables by their identifier ("table 538"), never as "node", and write acronyms in UPPERCASE.

Do not fetch the full data unless the user asks for it.
