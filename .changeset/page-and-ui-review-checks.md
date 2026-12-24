---
"@mystudio/devtools": patch
---

The `developing-page` skill now starts by naming the page's job and ends with checks of the running page: main action, long text, states, next steps and narrow layout. The `using-mystudio-ui` skill also asks for every real state of a control and one shadow level per surface.

`using-mystudio-ui` now keeps its rules and export table in `SKILL.md` and moves its steps into four workflows: choose a control, fix missing styles, change a theme preference and scope a preview. `devtools skills install using-mystudio-ui` copies them too. An app with an earlier copy needs `--force` once.
