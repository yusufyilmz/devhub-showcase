---
name: repo-development
description: Use when implementing or debugging routes, actions, authentication, services, quotas, browser hooks, chat state, assistant prompts or model output, imports, translations, config, logging or URL helpers, including changes that span packages.
---

# Develop a feature

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules. Its decision map names the workflow for each kind of change.

Follow root and scoped `AGENTS.md` and the repository's engineering conventions. Trace the requested behavior from each caller to its owner. Confirm the public export, implementation and nearest test before editing.

For stored fields, check that older documents still load before changing a shape. Keep authorization and ownership checks on the server.

Use fictional fixtures and stub providers. Run focused tests, affected typechecks and the verification gates in `AGENTS.md`. Report results and gaps.
