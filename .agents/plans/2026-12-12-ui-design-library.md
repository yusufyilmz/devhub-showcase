# Design Library · final checks

Use the [master UI audit](../../DESIGN.md#ui-review) for reuse, tokens, effects, motion and evidence. Continue from the [family register](../../public-packages/ui/docs/figma/ui-migration-register.csv) and follow the [handoff steps](../../DESIGN.md#figma-ui-handoff). Update the existing [Notion plan](https://app.notion.com/p/43131f7bdb5681de8a07e2d7fa3dfa8f) and owning tickets. No second inventory.

## December 12 checkpoint

**Inventory verified. Visual sign-off remains open.** At `e2ed5844` plus local changes, all 180 non-icon IDs on the [live page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) and all 1,124 variant IDs matched the register. There are 140 sets and 40 standalone components. The 876 icons share one inventory row. Recheck deltas with the [extractor](../../public-packages/ui/tools/design-library.md). Use the actual page and master IDs to resolve index aliases.

The 181 rows consist of 137 UPDATE, 22 COMPOSITION, 21 REFERENCE and one BLOCKED. Treat these as dispositions. For example, 77 rows still record only story execution for browser evidence. Inspect those stories and the remaining sampled variants before claiming visual parity. Do not restart accepted reviews.

The December 12 run of `pnpm check:ui-effects` exited 1. Six potential missing-effect entries cover Card, Card motion, Masonry, EditorToolbar, Footer and Header. Two shadow-size flags cover Masonry and VideoPlayer. Check the [documented overrides](../../DESIGN.md#which-components-need-a-shadow) before treating them as defects. Triage the six manual comparisons and eleven v1 differences separately. Do not clear flags by changing approved masters.

## Work in order

| Owner | Next verification |
| --- | --- |
| [UIV2-001](https://app.notion.com/p/43131f7bdb56812089d2dd9d482050be), [UIV2-002](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f), [UIV2-003](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7), [UIV2-044](https://app.notion.com/p/43331f7bdb568191b801cb2268e7c2f4) | Refresh [live variable evidence](../../public-packages/ui/tools/design-library.md#look-up-one-variable-or-frame) including newer recipe and timing IDs. Resolve the two WEB targets in the [master audit](../../DESIGN.md#additional-theme-values). Verify appearance scope, palette contrast, serif fallback, reduced motion and shadow-mode response. |
| [UIV2-035](https://app.notion.com/p/43131f7bdb568176a29ed3e9dc67f576), [UIV2-036](https://app.notion.com/p/43131f7bdb568119943acef051e05b31) | Check Lucide exports, branded exceptions, size, stroke, semantic colour, decorative hiding and labelled icon buttons in consumers. No per-glyph Code Connect requirement. Leave the 14 existing local templates intact. |
| [UIV2-011](https://app.notion.com/p/43131f7bdb568194922ef26ca4b3cca2) | Resolve [LoginScreen](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1316-2169) ownership against the existing login composition and Forms before adding an export. Recheck design-only, swapped and compatibility references. |
| [UIV2-027](https://app.notion.com/p/43131f7bdb5681fb8a87c34df5707450) and [UIV2-028](https://app.notion.com/p/43131f7bdb5681468c14c335cd7f5465) | Follow the [Editors & Customizers plan](2026-12-12-ui-editors.md) for shared controls, appearance and layout checks across both builders. |
| [UIV2-007](https://app.notion.com/p/43131f7bdb568113a970cdae558743f1) and the [category owners](../../public-packages/ui/docs/figma/ui-migration-register.csv) | Revisit the remaining effect flags (P1.9), open overlays, masked artwork, background motion, keyboard states and accessibility warnings. Separate source checks, browser evidence and [Code Connect](../../public-packages/ui/docs/storybook.md#code-connect-migration). |

[P1B.5–10 page reviews](mydevstudio-page-creation-and-editing-plan.md#page-review-order), P2 consumer adoption, [UIV2-039](https://app.notion.com/p/43131f7bdb56813cabe9eba45dde5081) through [UIV2-043](https://app.notion.com/p/43231f7bdb5681c0972ce5ff63b50b83) stay with their existing owners. The UI migration is complete. Use [the current package](../../public-packages/ui/README.md) for all callers. Check published React mappings and outstanding Dev Mode reviews against the [handoff record](../../public-packages/ui/docs/storybook.md#code-connect-migration).

## Execution checklist

- [x] **P1.1** Compare canonical IDs with the register. December 12 readback matched all 180 families and 1,124 variants. Icons were counted separately.
- [ ] **P2.1** Run the master audit on open cases, starting with story-only rows. Record measured differences and retest actual consumers.
- [ ] **P2.2** Finish [post-publication checks](../../public-packages/ui/docs/storybook.md#code-connect-migration) for Dev Mode snippets and Storybook associations.
- [ ] **P3.1** Update the register and existing tickets with remaining exceptions, measured coverage and sign-off decisions.
