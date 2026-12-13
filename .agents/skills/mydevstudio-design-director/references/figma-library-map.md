# MyDevStudio Figma library map

Start with the selected page or family in the [MyDevStudio file](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio). The December 8 page list is a navigation checkpoint. Check relevant nodes and actual approval as work resumes.

| Sidebar | Native owner |
| --- | --- |
| `00 - Cover` `2:287` | Entry shortcuts, directories, usage guide, references and linked examples. |
| `01 - UI / Tokens & Themes` `1173:1040` | Semantic variables, independent preference modes, token specimens and links to Typography and Customizers. |
| `02.01–02.04` | Colors `21:1150`, Lucide Icons `4:463`, flat Core (shadcn) `1149:734`, and Typography `1174:1042`. |
| `02.05–02.16` | Actions, Cards, Forms, Overlays, Feedback, Layout, Planning, Socials, Editors, Displays, Navigation and Chat, respectively. Move the original UI master to its owning category when approved. |
| Planned `02.17 - UI / Customizers` | Theme Customizer and Component Customizer, built from existing controls, styles and variables. Cover and Tokens & Themes link to their previews. |
| `02.18 - UI / Assets` `1210:1040` | Orbit, Signal, Atlas and Form Study originals. Brand Assets, Media Placeholders and Decorative Assets are reserved groups. Project Card belongs to Cards. |
| `03.01–03.14` | Section Library from Services `1158:6757` through Assistant & Chat `1158:6770`. Reuse foundation/UI assets and canonical section masters. |
| `04`, `05.01–05.06`, `06.01–06.02` | Platform Marketing & Access, Studio, and Template Library. Keep management, billing and publishing here. |
| `07`, `08.01–08.05` | User Websites. `07` owns published website pages. `08` groups Personal & Portfolio, Business & Commerce, Technology & Products, Education & Community, and Starters & Proposed. |
| Planned `09.01–09.07` | User Applications. Start from the existing MyDevStudio Template App Pages `753:10874` and confirm exact family destinations before moving originals. |
| `90`, `90.01`, `90.02` | Working copies and the Studio Creation/Publishing `1196:31014` and Template Library `1196:1650` prototypes. Canonical designs remain in their owning pages. |

Use the historical anchors below only to recover design intent or compare an affected family. The former Shared UI index `116:794` and former Section Library index `287:7464` are archived. The old Header/Footer board is comparison evidence. Read one relevant pointer at a time.

## Mezatonline product area

Use the same requested file and shared `01`/`02` foundations/UI and compatible `03` sections. Resolve the current sidebar before allocating a distinct `Mezatonline / <category>` page group; a planned `10.xx` prefix is a proposal until the live destination is verified. Do not place the marketplace under Studio or the PageForge user-app template group.

Review current Commerce & Collections, Identity & Text, Media & Editorial, Navigation, Forms and Feedback families as reuse candidates. Follow the active folder records to their actual masters; wrapper frames and historical node links do not establish canonical component identity or source parity. Marketplace bidding, checkout, reputation and operator behavior remain subject to [the product profile](mezatonline.md).

Inspect the current task context for shared work already owned by another epic before creating a new workstream. Record the route-to-frame map and any restricted product evidence in the owning app plan using [the planning workflow](../workflows/app-design-planning.md).

## Historical anchors

| Scope | Native Figma reference | Code relationship |
| --- | --- | --- |
| Header / Footer | [106:314](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=106-314) | `packages/ui` navigation/layout; inspect current exports |
| shadcn-derived components | [4:6598](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-6598) | Verify current source directory and CLI alias; keep core separate from foundations |
| Typography | [0:1](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=0-1) | Existing text styles, not a new typography system |
| shadcn primitives | [1:22](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=1-22) | Reuse underlying primitives |
| Icons | [4:463](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-463) | Prefer real existing component/vector instances |
| Custom shared UI and palette examples | [116:794](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=116-794) | Cross-check `packages/ui`, `packages/config` and `DESIGN.md` |

Do not create parallel palettes or normalize counts based on memory. User noted ten palette examples in custom shared UI; current code has multiple palette/theme dimensions. Inspect actual Figma collections and current semantic token source rather than assuming these numbers conflict.

### Shipped and reconciliation references

| Family | Reference | Status to recheck |
| --- | --- | --- |
| Services original reconciliation | [187:1038](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1038) | Original explorer review; preserve |
| Services completed pilot review | [263:6086](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=263-6086) | Completed prior pilot; benchmark, preserve |
| Services editable master | [262:6256](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=262-6256) | Existing master; preserve |
| Timeline reconciliation | [187:1324](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324) | Preserve as original review; current master linked below |
| Timeline masters | [306:7770](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=306-7770) | Item variants Timeline/Card, collection renderers Timeline/List/Cards, separate ledger proposal; verify section-level review and text styles |
| Gallery Grid reconciliation | [188:1387](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-1387) | Review; verify native master/state coverage |
| Gallery review slots | [188:1388](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-1388) | Review-local slots, not authoritative masters |
| FAQ reconciliation | [188:2259](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-2259) | Review exists; verify current contents |

### Earlier batch groups

- [Plan 1 Services pilot masters](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=262-5814)
- [Plan 2 Identity, headings and editorial](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6430)
- [Plan 3 Media and editorial](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=271-6430)

Prior inspection only, re-evaluate now: Plan 2 Heading, Text, Legal Text and Table of Contents contained component sets and review content. About Hero, About, Hero, Profile, Team and Quickstart appeared as empty master/review placeholders. Plan 3 Showcase had partial review content; Video, YouTube, Instagram, Pinterest, Blog Page, Posts Grid, Clients and Awards reviews appeared empty. Those are preliminary discoveries, not automatic Verified or Missing decisions.

### Earlier design proposals

| Proposal | Node |
| --- | --- |
| Services editorial list and card proposals | [283:7710](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=283-7710) |
| Services mix v2 | [284:7770](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7770) |
| About and Team | [284:7881](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881) |
| Projects and Blog | [284:8128](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128) |

These proposals contain fictional source copy and may include flattened one-off frames instead of true reusable instances. Audit compatibility before adopting. Keep proposals separate and labeled until React can support them.

### Runtime references

- [Storybook Services](http://localhost:6006/?path=/story/storybook-guide-services-composition--inherited-theme)
- [Live section explorer](https://mydevstudio.vercel.app/#section-library)
- Use `packages/ui/src/sections` for shared composition and `packages/types` for document contracts.
- Current source code and renderers win for shipped functionality; verified Figma masters and `DESIGN.md` for visual foundations.

### Prior creative direction

The user preferred the editorial, asymmetric visual compositions in [Sonnet's Projects + Blog proposal (284:8128)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128) and [About + Team proposal (284:7881)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881), but noted missing finishing touches (backgrounds, shadows/effects, interaction/motion). Treat these as creative baselines, not production-complete masters.

The later [Timeline master (306:7770)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=306-7770) has valuable variant and instance structure, but a prior visual comparison favored the contained and deliberate composition of [Timeline reconciliation review (187:1324)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324). This is guidance to salvage architecture and recover/polish the visual baseline, not to discard native masters. Reinspect before editing. [Premium finishing](../workflows/premium-finishing-pass.md) includes additional creative and handoff benchmark links and the non-regression procedure.
