# PageForge folder cleanup plan

**Goal:** A reader can tell from the top folder whether code edits a page, draws it, defines the rules or supplies ready-made designs.

**Status:** Files moved and checked on 24 December 2026. Uncommitted.

**Scope:** Move files in `packages/pageforge/src` and update imports, exports, docs and tooling. No behavior changes. Leave `editor/page-builder` and `editor/section-builder` where they are, because Step 2 of the [builder plan](2026-12-24-easy-builder-and-ai.md) joins them.

## File map

Tests and stories move with their source. Paths are relative to `packages/pageforge/src`.

| New folder | Files |
| --- | --- |
| `renderer/` | Everything in `editor/preview` except `PreviewViewport` and `usePreviewControls`, plus `editor/shared/theme.ts` |
| `editor/shared/` | `PreviewViewport` and `usePreviewControls`, which only the editor needs |
| `document/pages/` | `pages/*` except `template-sections` |
| `document/sections/` | `block-layout`, `capabilities`, `command-schema`, `commands`, `documents`, `fields`, `history`, `identity`, `import-section`, `index`, `insertion`, `items`, `layout`, `presets`, `proposals`, `render`, `sizing`, `tree` |
| `document/transfer/` | `transfer/*` |
| `document/portfolio/` | `portfolio/*` except `starters` |
| `document/drafts/` | `drafts/*`, unless the runtime work moves it first |
| `catalog/sections/` | `catalog`, `catalog-examples`, `catalog-recipes`, `catalog-variations`, `editorial-layouts`, `motion-layouts`, `search-layouts`, `time-layouts`, `portfolio-examples`, `public-examples`, `sample-content`, `section-content` |
| `catalog/templates/` | `templates/*`, `portfolio/starters` and `pages/template-sections` |

`editor/` may use all three. `renderer/` and `catalog/` may use `document/`.

`createSectionCatalog` now has its own `./catalog` export. `document/pages/starting-layout.ts` still reads the catalog. It is the one allowed exception, and the import check blocks any other. The check also stops the renderer from loading an editor.

## Also update

- `package.json` exports. Rename `./preview` to `./renderer` with its six outside importers. Keep the other public paths.
- `apps/storybook-app/.storybook/story-scope.ts`, which only finds stories under `editor`, and the title rules in `repo-cli.json`.
- `docs/section-builder-inventory.mjs`, `changes.test.ts` in devtools, `docs/conventions.md`, `DESIGN.md`, `.agents/rules.yaml`, the PageForge guides and the manual guide. Leave older plans as history.
- Regenerate catalogs and `AGENTS.md`.

## Verification

| Check | Result |
| --- | --- |
| Baseline and final typecheck, PageForge and Studio unit tests | Passed |
| PageForge stories: same count, fixed IDs unchanged | Passed. One timing failure under load, then three clean runs |
| Lint, conventions, exports, imports, catalogs, docs and links | Passed |
| Both app builds | Passed |
| Browser journeys | Not run |

## Execution checklist

- [x] **P1.1** Confirm no other work is active and record the baseline.
- [x] **P2.1** Create `renderer`.
- [x] **P2.2** Create `document`.
- [x] **P2.3** Create `catalog` and settle the two reversed links.
- [x] **P3.1** Update exports, tooling, docs and generated files.
- [x] **P4.1** Run the final checks.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
| P1.1 | Runtime work staged and finished; baseline typecheck 0, 529 PageForge tests passed |
| P2.1 | renderer created, 17 story files, titles unchanged, 171 story tests passed |
| P2.2 | document created with drafts, pages, portfolio, sections and transfer; 529 tests passed |
| P2.3 | catalog created with its own export; starting-layout is the one recorded exception |
| P3.1 | docs, links, agents, catalogs, exports, imports, conventions and lint exit 0 |
| P4.1 | tsc 0 in 4 workspaces; 1796 unit tests; PageForge stories pass (one timing failure, 3 clean reruns); both app builds exit 0; browser journeys not run |
