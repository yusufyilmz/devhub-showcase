# UI v2 Storybook and Code Connect QA

[UIV2-007](https://app.notion.com/p/43131f7bdb568113a970cdae558743f1) · [Migration plan](../../.agents/plans/2026-12-12-ui-design-library.md) · [Manual checklist](../testing/manual-testing.md#ui-storybook-qa)

## Story structure

- Open [Welcome](http://localhost:6006/?path=/story/storybook-guide-welcome--welcome) for the entry points and [Tokens & themes](http://localhost:6006/?path=/story/storybook-guide-foundations--overview) for live specimens. The five groups follow the [Figma foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040). Values come from the shared CSS. Use the [foundation register](ui-foundations.md) for known gaps between Figma and the runtime.
- Colocate stories with the public component. Start with a useful standalone example and named variants. Add composition stories when the component accepts slots or participates in a larger layout. Keep story IDs stable. See [SectionHeading](http://localhost:6006/?path=/story/ui-sections-section-heading--responsive-compositions) for width groups with labeled specimens.
- The UI v2 component canvas provides a neutral frame and constrained width. Use `layout: "fullscreen"` for stories that need the full viewport. Keep `pageCanvas` and `sectionCanvas` for their existing page and section uses.
- Storybook loads the shared foundation once through `@shared/ui_old/foundation.css`. Check the promoted components under **UI** and reference stories under **UI Old**. Use the toolbar for brand, light/dark, density, radius, viewport, and motion. For independent inline examples, use the public v2 `ThemeScope`. Document-level controls also affect portals. A portal owned by an individual scope must receive that scope's attributes.
- Each category needs a stable visual fixture and isolated interaction cases. Use the existing Chromatic addon to record and approve the first comparison for each stable fixture. The mixed composition and responsive heading fixtures request 390px and 1440px captures. Keep fictional content and freeze clocks, randomness, and data. Avoid capturing transient steps as baseline states. Record the approved reference build and capture URLs in the handoff.

## Category Definition of Done

| Gate | Evidence to record |
| --- | --- |
| Source and design | Current source SHA, category ticket and canonical Figma masters. Inventory public exports, variants, states, slots, and current callers. Link Figma playback and screenshots, with unverified interactions identified. |
| Tokens | Review token deltas first. Link approved Figma variables and shared source, or record that the category requires no token changes. Compare a v1 consumer and v2 under the same settings. |
| Stories and visual QA | Colocated isolated and composed stories with realistic data. Check phone, tablet and desktop, all three densities, light/dark and an alternate brand. Exercise independent scopes and scoped portals where relevant. Include approved baseline or diff links and explain intentional visual changes. |
| Interaction and accessibility | Cover keyboard order, visible focus, activation, dismissal, disabled/loading and reduced motion where applicable. Add story play functions, focused tests and a manual checklist. Record exact commands and results. |
| Integration | Typecheck, affected tests and builds, catalog/exports/architecture checks where applicable. For new client hooks, dependencies or server consumers, verify server imports and hydration where relevant and record before/after build or bundle evidence. |
| Code Connect | Record exact exported component, source path, canonical node, property and nested-instance checks, local parse result, and Dev Mode result separately. Use the procedure below. |
| Migration | Record migrated callers, remaining v1 callers, blockers, and the rollback path. Link the reviewable implementation and update the ticket's **How to test**. |

## Code Connect migration

December 12 · The maintainer confirmed publication of all 235 `React` mappings after the framework label was corrected. Figma MCP returned the expected source and import for ten sampled masters. Verify Dev Mode and Storybook associations separately. Earlier `React v2` lookup results in the [family register](ui-migration-register.csv) predate publication.

- Toolbar, Toggle, SidebarNavigationList, TrainingWeekSelector and SectionHeading returned snippets without empty prop expressions or lookup errors in this sample.
- Check the returned snippets on actual instances before sign-off. Button, Calendar, LanguageSelector and TrainingWeekDay returned empty JSX expressions. Code returned a missing `Text#947:0` property on all 22 variants.

Check icons in their consuming components for the correct glyph, sizing, stroke, colour and accessible name. The 876 glyphs share one inventory row. The 14 existing local icon templates are optional examples. Exclude individual icons from required mapping and publication totals. Verify swaps on the consuming master.

[figma.config.json](../../figma.config.json) selects only `packages/ui/src/**/*.figma.ts` with the `React` label. The [previous mappings](https://github.com/yusufyilmz/devhub-showcase/blob/e2ed5844d4bbb857f0c2b5430a92abf882981777/figma.config.json) also used `React`. Verify the source and snippet on each shared target before treating a remote match as current.

1. Run `pnpm figma:parse` and check each canonical node, label, public import and source path. Keep compatibility IDs distinct from active masters.
2. Compare enum keys, booleans, text fields, slots and swaps against Figma. Verify the public examples. Use `pnpm figma:preview` and `pnpm figma:check` for authenticated preview and dry-run validation when authorized.
3. Publish only with explicit approval. Verify Dev Mode and nested imports separately after publication.

For [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-332), compare the [public export](../../packages/ui/src/sections/section-heading/index.ts) and [template](../../packages/ui/src/sections/section-heading/SectionHeading.figma.ts) with Dev Mode. Check responsive levels, hidden text and nested actions.

## UIV2-007 verification

December 12 · Storybook built successfully. All 43 focused Chromium stories and 20 Studio browser cases passed. Use the [pilot checklist](../testing/manual-testing.md#ui-design-library-pilot) for visual review. The [Design Library plan](../../.agents/plans/2026-12-12-ui-design-library.md) tracks remaining effects and accessibility work.

## Copyable category Work handoff

Open a new Work session with GPT-6.2 High and paste the filled template.

```text
Category and issue:
Current checkout, SHA, and dependency tickets:
Refreshed Figma master, variable, and reference links:
Token deltas and approval:
Figma playback/screenshots and unverified states:
Public API, variants, slots, source, and current consumers:
Implementation scope, excluded work, and rollback:
Isolated/composed stories, theme matrix, and visual baseline or diff links:
Keyboard/focus/loading/disabled/reduced-motion evidence:
Commands, outputs, build/client boundary or bundle evidence:
Mapping source/master IDs, enum/boolean/instance checks, and Dev Mode result:
Migrated consumers, remaining v1 use, publication status, and blockers:
How to test and PR or local review links:
```
