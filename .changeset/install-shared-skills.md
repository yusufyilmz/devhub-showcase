---
"@mystudio/devtools": minor
---

Add `devtools skills install <name>`, which copies the shared `using-mystudio-ui`, `using-mystudio-services` or `developing-page` skill into an app. The command also writes the installed package's catalog into the skill as `references/CATALOG.md`. Edited skills are left alone unless `--force` is set.

`devtools generate catalog` and `devtools check catalogs` now cover those skill catalogs too, and `devtools lookup` searches them.
