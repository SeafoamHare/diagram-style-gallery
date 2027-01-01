---
tags: [skill-creator]
max_turns: 30
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Our docs site has a dark theme. Please draw a sequence diagram of how login works: the browser sends the user to the auth server, the user signs in there, the auth server redirects back to our backend with a code, the backend exchanges the code for tokens with the auth server, then sets a session cookie and the browser loads the dashboard. Save it as login-sequence.svg.
