---
"@mystudio/devtools": major
---

The default `checkConfigDirectory` is now `.config` instead of `tools/configs`. Move your check overrides and data from `tools/configs/` to `.config/`, or set `"checkConfigDirectory": "tools/configs"` in `repo-cli.json` to keep the old location.
