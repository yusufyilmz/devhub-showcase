---
"@mystudio/devtools": minor
---

`devtools check skills` now also checks the documents agents read, runs Biome formatting and markdownlint when installed, and accepts `--external`. `--affected` checks the affected files itself instead of running the `check:skills` script.

The skill file size warning drops from 65,536 to 8,000 bytes.

It also rejects `pnpm --filter` commands that name no package or a missing script.
