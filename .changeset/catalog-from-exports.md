---
"@mystudio/devtools": minor
---

Catalog generation reads each package's `package.json` exports and source JSDoc. `CATALOG.md` is now the file you edit: only its `BEGIN`/`END` blocks are rewritten, and `catalog.guide.md` is no longer read. Move guide content into `CATALOG.md`, and turn `<!-- registry:name -->` markers into `BEGIN:registry:name` / `END:registry:name` blocks.
