# MyDevStudio Figma Design Library Plan

December 8, 2026

## 1. Scope

Complete the missing reusable components, variants, foundations and design library categories before starting detailed design reviews.

Execution order:

1. [Figma Design Library Plan](2026-12-08-figma-design-library-plan.md)
2. [Figma Design Review Plan](2026-12-08-figma-design-review-plan.md)
3. [Implementation Final Plan](2026-12-08-implementation-final-plan.md)
4. [Code Connect Plan](2026-12-08-figma-code-connect-plan.md)

Use the [MyDevStudio Figma library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio), repository, Storybook and `mydevstudio-design-director` skill.

Plan 1A owns scoped native Figma creation and verification. React, Code Connect, publication and deployment are separate phases. Put comprehensive design and consumer reviews in the [Figma Design Review Plan](2026-12-08-figma-design-review-plan.md).

## 2. Library ownership

| Area | Responsibility |
| --- | --- |
| `01` | Tokens and themes |
| `02.01` | Colors |
| `02.02` | Icons |
| `02.03` | Core |
| `02.04` | Typography |
| `02.05` | Actions |
| `02.06` | Cards |
| `02.07` | Forms |
| `02.08` | Overlays |
| `02.09` | Feedback |
| `02.10` | Layout |
| `02.11` | Planning |
| `02.12` | Socials |
| `02.13` | Editors |
| `02.14` | Displays |
| `02.15` | Navigation |
| `02.16` | Chat |
| `02.17` | Customizers |
| `02.18` | Assets |
| `03.01–03.14` | Section Library |

Pages consume the shared library. They do not own reusable components.

## 3. Batch specifications

| Wave | Order and ownership |
| --- | --- |
| 1 · Foundations | P1A.1–P1A.2, sequential. Save the baseline and required token and variant evidence before any component lane writes. |
| 2 · Component additions | Parallel preparation across eight lanes. Lane 1 Customizers. Lane 2 Homepage. Lane 3 Editors and content editing. Lane 4 Navigation and QuickLinks. Lane 5 Forms, Cards and Actions. Lane 6 Chat and Assistant. Lane 7 Planning and Displays. Lane 8 Assets and independent section gaps. Coordinate a single writer for each owner and serialize native file changes. |
| 3 · Integration and verification | P1A.6–P1A.8 after the component lanes. Check remaining section and template dependencies in parallel with creation QA, with one writer at a time for native changes. |

### P1A.1 — Establish the baseline

Use live master and instance readback alongside the current source, exports and stories. Classify each candidate as Reuse, Extend, Create or Keep Local. Record the canonical owner, current IDs/keys, dependencies and applicable states. For substantial edits, establish a recoverable checkpoint or isolate additive work so the current masters and assets are the recoverable baseline.

### P1A.2 — Complete missing foundations and variants

Reuse [Tokens & Themes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040), [PageHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=729-8114), [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-332) and [Background](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=398-8978). Inspect their actual variants and dependent designs before adding a documented gap. Preserve existing IDs, styles and effect contracts. Check Heading at its Section Library owner and Glow within Layout. Keep all four shadow levels (`none`, `soft`, `medium`, `strong`) and preserve the existing Assets originals.

### P1A.3 — Complete Customizers and theme variables

Create `02.17 - UI / Customizers`.

#### Design references

- [Layout and section customization](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=552-17267)
- [Responsive and Turkish customization](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19886)
- [Customization states](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-19682)
- [Make it yours](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-22645)

#### Source references

- [ThemeCustomizer](../../packages/ui/src/customizers/theme-customizer)
- [ComponentCustomizer](../../packages/ui/src/customizers/component-customizer)
- [Theme configuration](../../packages/config/src/theme/index.ts)
- [Design tokens](../../packages/ui/src/styles/tokens)
- [Portfolio themes](../../packages/types/src/portfolio/themes.ts)

#### Theme variables

| Source groups | Figma acceptance |
| --- | --- |
| Color | `theme` (light, dark, system), `brand` (all 23), `portfolio-theme` (all 8), `companion` (all 17) |
| Font | `font`, `weight`, `tracking` |
| Size | `font-size`, `line-height`, `scale`, `spacing`, `radius` |
| Surface | `border`, `shadow`, `blur`, `opacity` |
| Motion | `transition`, `animation`, `perspective` |
| Configured groups outside the rendered panel | `accent`, `container`, `gradient`. Map accent to the applicable accent styles, container to `data-container-size`, and gradient to the two explicit selectors and the base behavior. Show these as reference options only. |

Use the exact value lists from Theme configuration. Represent supported values through existing semantic collections, aliases and independent previews. Keep the 19 rendered groups in the panel. The token stylesheet has no direct selectors for border `moderate`, radius `none` / `moderate` / `circle`, transition `elastic`, or animation `base` / `elastic`. Check fallback behavior at the consuming CSS before adding a visual state. System appearance follows the platform in React. Figma uses separate light and dark examples. The native preview is a specimen.

#### Reusable components

| Component | Responsibility |
| --- | --- |
| ThemeCustomizer | Complete theme customization |
| ComponentCustomizer | Component properties and live preview |
| CustomizerGroup | Reusable control group with title and description |
| CustomizerField | Labeled preference control with inherited/default state |
| ThemePicker | Portfolio theme preset selection |
| PalettePicker | Brand and accent selection |
| ThemeLab | Controls and themed preview composition |

Reuse the current Card, Select, Input, Slider, Checkbox, Tabs and Button where the source calls for them. Build the field and group dependencies before the full and compact panels. Use `ThemeCustomizer` for the theme preferences, `ComponentCustomizer` for component properties and live specimens, and Editors for `ContentEditor`, `LayoutPicker` and `PreviewToolbar`. Capture narrow and wide examples plus the applicable preview, reset, code and copy states. Verify the app chrome and the preview can retain independent modes. Link the native examples from Cover and Tokens & Themes.

### P1A.4 — Add reusable homepage components

Reference the [homepage design](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19813), deployed homepage, Storybook and `packages/ui/src/sections/home-section`.

| Existing implementation | Generic family | Owner |
| --- | --- | --- |
| HomeHeroSection | Hero composition consuming PageHeading | Sections / Identity & Text |
| HomeHeroOrbit | Background hero decoration consuming approved artwork | Layout |
| HomeWebsitesCarousel and portfolio examples | WebsiteCarousel | Displays. Assess the two existing page-local Worlds carousel sets and retain their keys/instances. |
| HomeThemePicker | ThemePicker | Customizers (P1A.3) |
| HomeThemeSection | ThemeLab | Customizers (P1A.3) |
| HomeLibrarySection | SectionLibrary | Interactive Sections |
| HomeStudioSection | FeatureMasonry | Displays for reusable elements. Marketing owns its content. |
| HomeChatLauncher | ChatLauncher / ChatComposer | Chat |
| HomeFAQSection | FAQ | Sections |
| HomeCTASection | CTABlock | Actions |
| HomeHeader | Shared header composition | Navigation |
| HomeFooter | Shared footer composition | Navigation |

Use [Header](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=713-5616), [Footer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=713-5815), [FAQ](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=421-4919), [CTA](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=122-517), and [ChatComposer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=990-20361) as starting masters. Compare desktop and phone carousel contracts before relocating an original or extracting a shared dependency. Keep the Marketing composition, wrappers and app-specific fixture content in place.

### P1A.5 — Add page-derived reusable components

Use the existing Platform, Website and Application page compositions as references.

| Candidate | Owner | Reference |
| --- | --- | --- |
| SettingsRow (compose with Card for panels) | Forms | [Assistant permissions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1222-5660) |
| CatalogItemCard (WebsiteCard usage) | Cards | [Studio site card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=460-5744) |
| SelectionActionBar | Actions | [Selection bar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-21629) |
| EditorToolbar | Editors | [Editor controls](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-17574) |
| PreviewToolbar | Editors | [Preview controls](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-20607) |
| LayoutPicker | Editors | [Layout options](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=552-17272) |
| AssistantProposal (comparison state) | Chat | [AI proposed change](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-22960) |
| BoardCardDetails | Planning | [Card details](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=570-18503) |
| WeekDateStrip | Planning | [Fitness date strip](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1286-8298) |
| DocumentViewer / DocumentToolbar | Displays | [CV toolbar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=469-10769) |
| LoginForm / AccessGate | Forms | [Sign-in panel](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=534-16950) |
| QuickLinks / QuickLinkItem | Navigation | [Desktop](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=460-5854), [Mobile](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=460-6024) |

Use existing CatalogItemCard, PreviewFrame, WizardStepper, SectionTreeItem, PublishVisibilityRow, LoginScreen and Feedback where compatible. Treat EditorToolbar, PreviewToolbar and LayoutPicker as separate Editor controls. Keep comparison within AssistantProposal. Keep BoardCardDetails, WeekDateStrip and DocumentViewer logic in the owning app unless the source and designs show the same reusable contract.

#### QuickLinks requirements

Use the [desktop Account tools](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=460-5854) and [mobile Account tools](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=460-6024) as the initial design and usage references.

Build a QuickLinkItem before the QuickLinks container. Expose icon and indicator swaps, title and description, optional badge and a configurable prototype destination. Verify Default, Hover, Focus and Disabled. Show Row, Grid (wrapping) and Column with the reference link anatomy, using ListItem when its slots and spacing fit. Keep navigation content and destination handling with consumers. Use the existing desktop and mobile references as the comparison baseline.

#### P1A.5.1 — Source-derived reusable component additions

Complete missing Figma component families identified in the [MyDevStudio views](../../apps/my-dev-studio/views) directory.

| Component | Owner | Source reference |
| --- | --- | --- |
| FileUpload | Forms | [CV import](../../apps/my-dev-studio/views/studio/import/cv-import-editor.tsx), [Site images](../../apps/my-dev-studio/views/pageforge/site-images.tsx) |
| MediaPicker / MediaItem | Editors | [Gallery images editor](../../apps/my-dev-studio/views/pageforge/gallery-images-editor.tsx) |
| SortableList | Editors | [SortableList](../../packages/ui/src/editors/sortable-list/sortable-list.tsx) |
| ImportReview | Editors | [CV review](../../apps/my-dev-studio/views/studio/import/cv-import-review.tsx), [Google import review](../../packages/ui/src/display/google-import/google-import-review.tsx), [Site import](../../apps/my-dev-studio/views/pageforge/site-import.tsx) |
| DraftRecovery | Editors | [DraftRecovery](../../packages/ui/src/portfolio/recovery/DraftRecovery.tsx) |
| RevisionHistory | Editors | [RevisionHistory](../../packages/ui/src/portfolio/revision-history/editor.tsx), [Release review](../../apps/my-dev-studio/views/pageforge/release-review.tsx) |
| PublicationControls | Editors | [PublicationControls](../../packages/ui/src/portfolio/publication/editor.tsx) |
| AssistantProposal (same family as the comparison above) | Chat | [Fitness assistant](../../apps/my-dev-studio/views/fitness/plan-assistant.tsx), [PageForge assistant](../../apps/my-dev-studio/views/pageforge/assistant.tsx) |
| AssistantFeedback / PublishedSources | Chat | [Assistant tools](../../packages/ui/src/portfolio/assistant-tools.tsx) |
| Pagination | Navigation | [Pagination](../../packages/ui/src/core/pagination.tsx) |

Build only after checking the matching sources and current masters. Keep SortableList, MediaPicker and DraftRecovery here as dependencies of ContentEditor. Reuse shared actions, forms and feedback for the states each source actually supports. Leave validation, persistence, release orchestration and assistant domain data with their current app owners.

#### P1A.5.2 — Content editing components

Use these approved compositions as design references:

- [Content Editing](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19884)
- [Collections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19062)
- [Portfolio and CV Editors](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19061)

| Component | Responsibility |
| --- | --- |
| ContentEditor | Generic content editing composition |
| SectionInspector | Selected section properties |
| InlineEditor | Editable text and content selection states |
| SectionTreeItem | Existing row master, used with SortableList (P1A.5.1) |
| MediaPicker | Image and caption dependency from P1A.5.1 |
| CollectionEntryEditor | Structured collection entry fields |
| FieldVisibilityEditor | Website and CV field visibility |
| EditorToolbar | Reuse the master delivered by the toolbar batch |
| DraftRecovery | Recovery dependency from P1A.5.1 |

Assemble after the shared dependencies. Verify the desktop inspector and mobile editing compositions, including editable text/links, media or repeated items, ordering, visibility, and the source-supported read-only, empty and draft/save states. Keep collection, portfolio and CV data contracts with the consumer. Full editor page reconciliation remains in Plan 1B.

### P1A.6 — Complete missing Section Library designs

Extend the existing [Skills](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-6215) and [Languages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-6424) sets. Live readback found 768 and 375 variants in both sets. Verify desktop against source breakpoints and the approved portfolio examples before extending. Preserve Services and approved editorial compositions. Cover other families only where an existing page or template requires a demonstrably missing renderer or variant.

### P1A.7 — Complete missing template designs

The [Professional Portfolios collection](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1303-7373) contains seven families and 34 desktop/mobile frames.

Portfolio source references:

- `apps/my-dev-studio/services/examples/data.ts`
- `packages/config/src/portfolio/portfolio-templates.ts`

Keep existing individual themes and branding. Detailed template improvements and live-page parity checks belong to Plan 1B.

### P1A.8 — Component creation verification

For every changed family, record the owner, source or gap, canonical node ID and key, required properties and variant states, and inspected render links. Read back native Auto Layout, semantic variable/style bindings, nested instance links, and responsive overrides. Inspect actual-size states and applicable light, dark and alternate appearance. Distinguish source/stories inspection from runtime behavior. Record recovery and unresolved checks in the evidence table.

## 4. Evidence

| Date | Family or batch | Verified evidence and next action |
| --- | --- | --- |
| 2026-12-08 | Portfolio examples | Existing evidence preserved. Live readback found 34 named desktop/mobile frames across seven groups in [Professional Portfolios](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1303-7373), directly under 08.01. |
| 2026-12-08 | Foundation variants | **Reuse.** SectionHeading 117:332 has 33 variants and covers levels 1–3 and all four source visual roles. PageHeading 729:8114 has 21 variants. Heading 435:5352 has desktop/tablet/mobile. Background 398:8978 has all four GlowVariants story surfaces through `effect=aurora`. Preserve the existing four shadow modes. |
| 2026-12-08 | Platform Gradient | **Extended.** [Gradient master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=739-8099) kept its key and all 13 original variant keys. [Platform variant](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1327-3784) binds both source stops and a zero-alpha fade in the existing Brand Primitives and Storybook collections. [Configurable Background](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=740-8082) exposes the added choice with the prior default. Native readback verified all three stop aliases and three resolved modes. Inspected [Light, Platform Dark and Cyan specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1329-3780) at 320 × 180 after correcting the fade. Figma uses normalized specimen geometry. The authoring API provides no version-history checkpoint. The additive change is recoverable by restoring the recorded preferred values and removing the new variant, specimens and variables. |
| 2026-12-08 | Foundation source checks | Existing Background, GlowBackground, PageHeader and SectionHeading unit tests passed (12 tests in four files) via the checkout's `pnpm run test:unit` command with the four explicit paths. Docs and local-link checks also passed after the wave plan revision. |
| 2026-12-08 | Forms, Cards and Actions | **Created and verified.** [SettingsRow](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1334-2390), [FileUpload](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1334-2411) and [SelectionActionBar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1334-2646). Native readback verified variants, nested Switch/Button instances, editable text and visibility properties, and Geist type. Inspected corrected [Forms specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1334-5317) (440 px settings, 320 px upload) and [SelectionActionBar specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1334-5676) (860 px and 343 px with Turkish copy). Rebound dark-mode Lucide strokes on the new instances to semantic foreground and primary. Reuse CatalogItemCard 865:17347 and LoginScreen 1316:2169. |
| 2026-12-08 | Customizers | **Created and verified.** [02.17 Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-6112) contains ThemeCustomizer 1336:11567, ComponentCustomizer 1336:12322, ThemeLab 1336:12443, CustomizerField 1336:6114, CustomizerGroup 1336:6128, ThemePicker 1336:6590 and PalettePicker 1336:6430. [Preference reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-14558) documents all 22 groups, the three configuration-only groups, CSS gaps and exact values. Native readback verified 19 controls, 23 brand swatches, 17 companion colors and eight portfolio presets. Reused current collections and added source-backed values to Brand Primitives. Inspected [980 px and 320 px specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-13877) in Light, Platform Dark and Cyan, including Turkish and independent preview mode. Cover 1336:15000 and Tokens & Themes 1336:15001 link to the page. Keyboard, runtime switching and clipboard need separate checks. |
| 2026-12-08 | Navigation and QuickLinks | **Created and verified.** QuickLinkItem 1336:4523, QuickLinks 1336:4584 and Pagination 1336:4786. [Specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-5803) verify four states, 1312 px row, 704 px two-column wrap, 343 px Turkish column and 480/320 px pagination. Read back configurable properties, slots, nested masters, native hover and one scoped example destination. ListItem 248:5731 remains the bullet/text owner. Approved Account tools refs retain their IDs. Prototype playback and React runtime remain unchecked. |
| 2026-12-08 | Editors and content editing | **Created and verified.** [Toolbars and layout specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24812) reference EditorToolbar 1336:24180, PreviewToolbar 1336:24356, LayoutPicker 1336:24476 and Layout Option 1336:24389. [Workflow specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-28847) cover MediaPicker 1336:27495, MediaItem 1336:27400, SortableList 1336:27629, DraftRecovery 1336:27791, ImportReview 1336:27905, RevisionHistory 1336:28016 and PublicationControls 1336:28111. [Content editing specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1344-4367) use InlineEditor 1344:2852, SectionInspector 1344:2880, CollectionEntryEditor 1344:2944, FieldVisibilityEditor 1344:3030 and ContentEditor 1344:3205. Final readback verified 16 sets and 74 variants, preserved the four reused editor masters and confirmed style links on all 214 owned text layers. Inspected responsive renders including the 320 px Turkish specimen. Inline editing and layout cards follow the approved designs. The current PageForge runtime uses an inspector apply action and NativeSelect. |
| 2026-12-08 | Initial reuse | Live native readback confirmed the existing editors, navigation, typography and layout masters identified above. Storybook source supplies ThemeCustomizer Demo, NarrowCanvas and WideCanvas, and ComponentCustomizer Default, PreviewOnly and WithProps. |

## Execution checklist

- [x] **P1A.1.1** Read checkout and design instructions, compare the mounted plan with the newer checkout plan, and retain the staged baseline and saved evidence.
- [x] **P1A.1.2** Record the foundation candidate dispositions, approved reference renders and scoped recovery path. Later waves record their own baselines.
- [x] **P1A.2.1** Verify the scoped foundations against source and close the evidenced Platform Gradient gap. Keep further preference coverage under P1A.3.1.
- [x] **P1A.3.1** Map all 22 preference groups and exact option values to existing collections, verified source values or explicit gaps.
- [x] **P1A.3.2** Build 02.17 in dependency order and verify the two customizers, pickers, ThemeLab and native Cover and Tokens & Themes links.
- [ ] **P1A.4.1** Reconcile homepage candidates with current masters and source, then verify the missing reusable additions.
- [x] **P1A.5.1** Build and verify QuickLinkItem, QuickLinks and Pagination in Navigation.
- [x] **P1A.5.2** Verify the prioritized SettingsRow, SelectionActionBar, EditorToolbar, PreviewToolbar and LayoutPicker gaps and create or extend the canonical masters.
- [ ] **P1A.5.3** Resolve source-derived FileUpload, MediaPicker, SortableList, ImportReview, DraftRecovery, RevisionHistory, PublicationControls, AssistantProposal, AssistantFeedback and PublishedSources against their canonical dependencies.
- [x] **P1A.5.4** Verify ContentEditor, SectionInspector, InlineEditor, CollectionEntryEditor and FieldVisibilityEditor with the existing SectionTreeItem and the shared editing dependencies.
- [ ] **P1A.6.1** Verify and complete required Skills and Languages desktop variants and any evidenced portfolio section gaps.
- [x] **P1A.7.1** Create initial designs for all 16 registered portfolio examples and Yusuf's engineer reference.
- [x] **P1A.7.2** Consolidate and verify the professional portfolio collection in 08.01 with 34 desktop/mobile frames.
- [ ] **P1A.7.3** Confirm initial compositions across 08.01–08.05 and address only evidenced template or dependency gaps.
- [ ] **P1A.8.1** Verify each changed batch and record node links, evidence and limitations. Run `pnpm check:docs` and `pnpm check:links --no-external` for the plan.
