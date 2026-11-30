---
name: find
description: Find which Idescat statistics cover a topic and at which territorial levels
argument-hint: <topic, e.g. unemployment, tourism, housing prices>
---

The user wants to know which official Idescat statistics cover this topic: $ARGUMENTS

Follow the `workflow` skill:

1. List the available statistics with the Idescat connector (`get_idescat_stats`).
2. Select the statistics that match the topic. Topic words may need translating to Catalan (for example, unemployment → atur, housing → habitatge, tourism → turisme).
3. For each match, show its acronym in UPPERCASE, a one-line description, whether it has tables (`datasets`), and its territorial levels (`geo`).
4. If several statistics fit, say which one is the best default and why. For population, prefer CENSPH, or EP for half-yearly data, and do not suggest PMH unless the user asks for it.
5. Finish by offering to open one of them (list its tables, or fetch data).

Do not give any figures in this answer; it is only a guide to what exists.
