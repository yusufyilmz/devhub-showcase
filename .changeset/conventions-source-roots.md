---
"@mystudio/devtools": minor
---

`devtools check conventions` now checks naming and imports in every source root listed in `sourceFolders`, including roots without `src/`. It also fails on an unknown `--rule` name instead of reporting zero findings. Fix or remove any script that passes one, such as `--rule barrel-imports`.

It also accepts `--changed --all`, which checks every file that a branch changes, including committed ones.
