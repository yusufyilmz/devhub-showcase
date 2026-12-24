---
"@mystudio/devtools": minor
---

Add `devtools generate exports`. It fills `exports` and `publishConfig.exports` from a package's source folders and its `exports.config.json`. `devtools check exports` now fails when those lists are out of date. Packages without the config file are unaffected.
