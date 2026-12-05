# MyDevStudio Figma library map — inspect, do not assume completion

These are **navigation pointers from prior work**, not a claim that the current live file is unchanged. Check their node structure and visibility before making decisions. A design proposal is not the shipped React renderer. Preserve the existing completed Services pilot.

## Existing shared foundations

| Scope | Native Figma reference | Code relationship |
| --- | --- | --- |
| Header / Footer | [106:314](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=106-314) | `packages/ui` navigation/layout; inspect current exports |
| shadcn-derived components | [4:6598](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-6598) | `packages/ui/src/components` per existing integration; verify current layout |
| Typography | [0:1](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=0-1) | Existing text styles, not a new typography system |
| shadcn primitives | [1:22](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=1-22) | Reuse underlying primitives |
| Icons | [4:463](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-463) | Prefer real existing component/vector instances |
| Custom shared UI and palette examples | [116:794](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=116-794) | Cross-check `packages/ui`, `packages/config` and `DESIGN.md` |

Do **not** create parallel palettes or normalize counts based on memory. User noted ten palette examples in custom shared UI; current code has multiple palette/theme dimensions. Inspect actual Figma collections and current semantic token source rather than assuming these numbers conflict.

## Shipped/reconciliation references

| Family | Reference | Status to recheck |
| --- | --- | --- |
| Services original reconciliation | [187:1038](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1038) | Original explorer review; preserve |
| Services completed pilot review | [263:6086](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=263-6086) | Completed prior pilot; benchmark, preserve |
| Services editable master | [262:6256](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=262-6256) | Existing master; preserve |
| Timeline reconciliation | [187:1324](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324) | Preserve as original review; current master is linked below |
| **Timeline current masters** | **[306:7770](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=306-7770)** | **Continue here; item variants Timeline/Card, collection renderers Timeline/List/Cards, separate ledger proposal; verify section-level review and text styles** |
| Gallery Grid reconciliation | [188:1387](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-1387) | Review; verify native master/state coverage |
| Gallery review slots | [188:1388](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-1388) | Review-local slots, not authoritative masters |
| FAQ reconciliation | [188:2259](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-2259) | Review exists; verify current contents |

## Batch groups

- [Plan 1 Services pilot masters](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=262-5814)
- [Plan 2 Identity, headings and editorial](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6430)
- [Plan 3 Media and editorial](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=271-6430)

**Prior inspection only, re-evaluate now:** Plan 2 Heading, Text, Legal Text and Table of Contents contained component sets and review content. About Hero, About, Hero, Profile, Team and Quickstart appeared as empty master/review placeholders. Plan 3 Showcase had partial review content; Video, YouTube, Instagram, Pinterest, Blog Page, Posts Grid, Clients and Awards reviews appeared empty. Those are preliminary discoveries, **not automatic `Verified` or `Missing` decisions**.

## Previous Claude design proposals — not shipped parity evidence

| Proposal | Node |
| --- | --- |
| Services editorial list and card proposals | [283:7710](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=283-7710) |
| Services mix v2 | [284:7770](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7770) |
| About and Team | [284:7881](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881) |
| Projects and Blog | [284:8128](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128) |

These proposals contain fictional source copy and may include flattened one-off frames instead of true reusable instances. Audit compatibility before adopting. Keep proposals separate and labeled until React can support them.

## Running references

- [Storybook Services](https://yusufyilmz.github.io/devhub-showcase/?path=/story/ui-sections-services-section--default)
- [Live section explorer](https://mydevstudio.vercel.app/#section-library)
- React ownership: `packages/ui/src/sections` and metadata in `packages/config`.
- Source code and current renderers win for **shipped functionality**; verified Figma masters and `DESIGN.md` for visual foundations.

## Current continuation plan

See [Figma library reconciliation plan](../../../plans/2026-12-05-figma-library-reconciliation.md). **At the December 5 live inspection, Timeline had native Item (306:7788) and Collection (308:7864) sets.** Inspect the latest Figma file again, finish only genuine gaps, and never reconstruct these masters wholesale.

## Creative direction benchmark, updated after user review

The user prefers the editorial, asymmetric visual compositions in [Sonnet's Projects + Blog proposal (284:8128)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128) and [About + Team proposal (284:7881)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881), but says their **finishing touches are missing** (backgrounds, shadows/effects, interaction/motion). Treat these as creative baselines, not production-complete masters.

The later [Timeline master (306:7770)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=306-7770) has valuable variant and instance structure, but a prior visual comparison favored the contained and more deliberate composition of [Timeline reconciliation review (187:1324)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324). This is an instruction to **salvage the architecture and recover/polish the visual baseline**, not to trash the native masters. Reinspect the current file before editing.

Follow [the premium finishing pass](../workflows/premium-finishing-pass.md) for all continuation work.
