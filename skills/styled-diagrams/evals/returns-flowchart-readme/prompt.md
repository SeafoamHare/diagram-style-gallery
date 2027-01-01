---
tags: [skill-creator]
max_turns: 30
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Can you draw our web shop's returns process as a flowchart for the project README? It goes like this: the customer asks for a return, support checks whether the order is less than 30 days old, if not the request is refused and the customer is told why. If it is, we email a return label, the warehouse checks the parcel when it arrives, an undamaged item gets a full refund and a damaged one a partial refund, and in both cases the customer gets an email. Save it as returns.svg.
