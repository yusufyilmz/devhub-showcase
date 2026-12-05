# MyDevStudio Figma plans · Start here

**Created:** 2026-12-05  
**Scope:** Existing section library, V12 page library, token variables, shadow parity, Background/Aurora and serif typography.

## What's inside

This toolkit bundles **9 plan/inventory files** from the last final ZIP, the user-supplied **V12 HTML reference**, five copy/paste agent prompts, and an install helper. The newer **tenth plan, Effects & Foundations**, was already committed directly to [GitHub main](https://github.com/yusufyilmz/devhub-showcase/blob/main/.agents/plans/2026-12-05-figma-effects-foundations-followups.md). The helper fetches it **only if your local copy is missing**. This keeps the committed version canonical and avoids replacing active edits.

### Section library

1. `.agents/plans/2026-12-05-figma-library-reconciliation.md` — original reconciliation checklist (historical steps may now be done; verify before checking off).
2. `.agents/plans/2026-12-05-figma-sonnet-creative-plan.md` — creative section families and variants.
3. `.agents/plans/2026-12-05-figma-opus-review-plan.md` — native component quality and engineering review.

### Page library · V12 (64 screens)

1. `.agents/plans/2026-12-05-figma-v12-pages-master-plan.md` — all pages and screen-level delivery.
2. `.agents/plans/2026-12-05-figma-v12-pages-sonnet-design.md` — Sonnet creative pages.
3. `.agents/plans/2026-12-05-figma-v12-pages-gpt-review.md` — Opus technical/visual review.
4. `.agents/plans/2026-12-05-figma-v12-screen-inventory.json` — 64-screen reference registry.

### Foundations and follow-ups

1. `.agents/plans/2026-12-05-figma-token-audit.md` — the eight inspected Figma variable collections and typography styles.
2. `.agents/plans/2026-12-05-shadow-tokens-code-reconciliation.md` — specific shadow code audit and reconciliation.
3. `.agents/plans/2026-12-05-figma-effects-foundations-followups.md` — [live GitHub plan](https://github.com/yusufyilmz/devhub-showcase/blob/main/.agents/plans/2026-12-05-figma-effects-foundations-followups.md), fetched by install helper. Covers Background Code Connect, GlowBackground, SectionFrame, 593 reported ad-hoc glow ellipses, 506 reported custom Figma shadows and Source Serif 4 vs Georgia.

## Current verified Figma layout

- [Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464): **already reorganized** into 7 categories, 59 family columns, 87 boards, 37 component sets and 177 variants. Figma instance IDs preserved; the family layouts have no clipping or overlap. **Do not move these again just because old plans still have unchecked boxes.**
- [MyDevStudio UI library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794): **now reorganized** into 8 categories, 51 family columns and 83 original boards/masters. The 59 component sets and 344 variants remain intact, with 150 labels linked to existing text styles and no clipping or overlap. **Do not redo this reorganization.**
- [Background master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=398-8978): existing Aurora master.
- [Background review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=398-8979): responsive/theme review board.
- [Trash / Old Versions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=371-14881): archive, not current masters.
- The Figma `pages` page already exists; **Templates is a planned separate Figma page, not yet created**. Do not place full screens into Sections. The four Sonnet app specimens currently remain in a dedicated `App specimens` category on `MyDevStudio UI` until they are explicitly reconciled with Pages.

## Safe installation (does not overwrite existing checklists)

1. Download this ZIP, then from the repository root:

```bash
cd /Users/yusufyilmaz/code/freelance/projects/devhub-showcase
unzip -n ~/Downloads/mydevstudio-figma-complete-toolkit-2026-12-05.zip -d .
bash scripts/figma-plans/sync-followup-plan.sh
git status --short .agents/plans
```

1. The helper uses `git show HEAD:<path>` or `git fetch origin main` and `git show origin/main:<path>`. It **does not checkout, merge, or pull**, and it **never overwrites** an existing file.
2. If an older local plan already exists, compare rather than automatically replacing it; these ZIP copies were originally initialized with unchecked tasks.
3. Open the supplied HTML reference at `references/figma-v12/MyDevStudio-Mockups-V12.html?screen=<screen-id>` in your browser (it is only a local reference; do not import the HTML as editable Figma components).

## Parallel workflow

1. **Sonnet** creates/finishes one section or page family while **Opus** reviews a different completed family. Never edit the same family/node at once.
2. Sonnet and Opus both audit live React, the current Figma library and tokens before changing anything. V12 mockups are reference material, not the target pixel design.
3. Homepage redesign may rearrange existing components without creating new ones. Global headers/footers and completed Studio Chat are kept.
4. Existing themes and variable collections are reused; `packages/ui/src/styles/tokens` is the canonical code source.
5. Only check off tasks with verified Figma node, screenshot, Storybook/React and test evidence. A previously completed board is not automatically a pending task.
6. For code changes (Background, shadows, serif), use a separate Git branch/PR and finish code behavior before Figma token migration.

## Prompts

Copy the relevant file in `prompts/`: `sonnet-sections.txt`, `opus-sections.txt`, `sonnet-v12-pages.txt`, `opus-v12-pages.txt`, or `effects-foundations.txt`.

## Decisions and constraints

- Template library is separate from the Pages library.
- Optional Calendar/Tasks/Fitness/Boards/Assistant/Jobs are site pages; Billing is account-only.
- Any public Calendar requires explicitly curated published events, separate from private connected calendar details and unpublished draft changes.
- Do not change global header/footer design or completed Studio Chat.
- V12 homepage is eligible for redesign **using existing components only**.
- The 10–15 existing themes and existing Figma variable collections should not be duplicated.
- Shadow parity: choose a canonical code scale first (recommended None/Soft/Medium/Strong=0/1/2/3), then reconcile Figma.
- Serif: Source Serif 4 in Figma versus code `--font-serif` fallback remains an explicit decision.
- No Figma publishing via this plan; Code Connect uses the GitHub integration after commit/push.

## UI library organization verified after package creation

See `FIGMA-UI-LIBRARY-STATUS.md` for the category breakdown and exact preservation/QA evidence. Do not treat completed physical reorganization as undone just because old plans still have unchecked items.
