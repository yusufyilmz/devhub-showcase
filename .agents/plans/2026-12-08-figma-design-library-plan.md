# MyDevStudio Figma Design Library Plan

December 8, 2026

## 1. Scope

Complete scoped, approved additions to reusable components, variants and foundations. Send new gaps found during a UI folder review here for a Reuse, Extend, Create or Keep Local decision.

Execution order:

1. [Figma Design Library Plan](2026-12-08-figma-design-library-plan.md)
2. [Figma Design Review Plan](2026-12-08-figma-design-review-plan.md)
3. [UI Implementation and Code Connect Plan](2026-12-08-ui-implementation-and-code-connect-plan.md), with React verification before Code Connect changes and publication.

Use the [MyDevStudio Figma library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio), repository, Storybook and `mydevstudio-design-director` skill.

Plan 1A owns scoped native Figma creation and verification. React, Code Connect, publication and deployment are separate phases. Use the [UI Review Master Plan](2026-12-08-ui-review-master-plan.md) for active UI and Section Library folder reviews and the [Figma Design Review Plan](2026-12-08-figma-design-review-plan.md) for the wider design and consumer review. Link verified native additions back to the affected folder plan. Record ready handoffs in the [Figma UI Ready log](../../docs/designs/figma-ui-ready.md) when they meet its criteria.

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

#### Portfolio appearance dialog intake

- [ ] **P1A.3.3** Resolve reusable coverage for the portfolio header appearance launcher and its visual preference dialog. Trace the [launcher and dialog](../../packages/ui/src/theme/theme-toggle.tsx), [option groups](../../packages/ui/src/theme/AppearanceOptions.tsx), [sample values](../../packages/ui/src/theme/styles.ts) and [dialog CSS](../../packages/ui/src/theme/settings.css). Compare the actual open dialog with existing Dialog, ThemePicker, PalettePicker and CustomizerField masters. Record Reuse, Extend, Create or Keep Local for the smallest necessary pieces. The select-based ThemeCustomizer has a distinct component-preview and code-preview use case.
- For an authorized addition, build only the missing reusable contract. A choice can carry a color, typography or effect sample, readable label, selected treatment and inherited default where supported. Assemble the dialog with grouped, wrapping choices and test a long scroll region at a narrow width. Verify the result in a portfolio-header specimen. Keep the existing P1A.3 creation evidence and link any new node IDs and verified states back to the [portfolio appearance pilot](2026-12-08-figma-design-review-plan.md#portfolio-appearance-pilot-after-ui-component-review).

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
| HomeHeader | Shared header composition | Layout |
| HomeFooter | Shared footer composition | Layout |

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

Extend the existing [Skills](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-6215) and [Languages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-6424) sets. The starting sets had 768 px and 375 px variants. The new 1280 px variants provide 1184 px of content at the approved desktop scale. See the evidence below for the renderer and viewport checks. Preserve Services and approved editorial compositions. Cover other families only where an existing page or template requires a demonstrably missing renderer or variant.

### P1A.7 — Complete missing template designs

The [Professional Portfolios collection](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1303-7373) contains seven families and 34 desktop/mobile frames.

Portfolio source references:

- `apps/my-dev-studio/services/examples/data.ts`
- `packages/config/src/portfolio/portfolio-templates.ts`

Keep existing individual themes and branding. Detailed template improvements and live-page parity checks belong to Plan 1B.

### P1A.8 — Component creation verification

For every changed family, record the owner, source or gap, canonical node ID and key, required properties and variant states, and inspected render links. Read back native Auto Layout, semantic variable/style bindings, nested instance links, and responsive overrides. Inspect states at their authored sizes in Light and Dark. Check a branded specimen in its own palette when relevant. Distinguish source/stories inspection from runtime behavior. Record recovery and unresolved checks in the evidence table.

Combine the changed component links, observed differences, verification and remaining issues in one batch summary.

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

| 2026-12-08 | Homepage reuse | **Reconciled.** [Marketing desktop and phone](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19813) retain their approved wrappers and fixtures. Hero reuses [PageHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=729-8114), the section [Hero](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5309) and [Hero decoration](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=753-17775) as applicable. Header, Footer, FAQ and CTABlock reuse their owners listed above. ThemePicker and ThemeLab reuse Customizers. The current HomeChatLauncher wraps [ChatWindow](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=998-21007) and [ChatComposer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=990-20361). The Marketing floating-launcher placeholder is an existing design reference. The current homepage source mounts the inline chat composition. |
| 2026-12-08 | Homepage reusable additions | **Created and verified.** [FeatureMasonry](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1372-3010) (key `e96b6a778a1588b47e263dac4a57a99b073eefec`) supplies three columns at 1200 px and one 343 px compact column through editable slots. Both variants use the Reveal Card set and semantic spacing. The rich card uses the shared Page Preview. [FeatureMasonry specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1372-3150) show Platform Dark, Light and Cyan, including the expanded Reveal state and confirmed content-fit height. [SectionLibrary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1355-5501) (key `25344893a658f0708e02ce757fab0ffb28a3ff05`) retains wide and compact results and no-matches variants with linked SectionHeading, Input, Button and preview renderer. Inspected the compact [Section Library specimen](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1355-6223). Reviewed the MasonryGrid, portfolio preview, Hero, library and homepage chat Storybook sources. Search, card interaction and CSS column balancing require runtime verification. |
| 2026-12-08 | Homepage carousel | **Aligned to source.** [WebsiteCarousel](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1355-4018) (key `34a8f2477ef31f97916bf8a278ed51ca6ec1f572`) retains all six wide/compact start, middle and end variants, nested Project Cards, Button states and slide position properties. Native slides now use the source 72% wide (864/1200 px) and 88% compact (301.84/343 px) bases. End previews align to the trailing edge. Inspected [wide start / Platform Dark](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1355-4663), [wide middle / Cyan](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1355-4782) and [compact end / Light](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1355-4905). Preserved the two original [desktop Worlds](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=497-13522) and [phone Worlds](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=497-15053) masters, their five keys each, original artwork and the page-local instances. Native checked geometry covers visual positions. Swipe, keyboard, lightbox and prototype playback remain unchecked. |
| 2026-12-08 | Editor and assistant dependencies | **Resolved.** [FileUpload](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1334-2411) uses Button with four file states. [MediaPicker and MediaItem](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-27495) use Image, Input, Badge and Button. File upload remains a separate Forms dependency in source. [SortableList](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-27629) uses SectionTreeItem. [DraftRecovery](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-27791) uses Button for recovery actions and semantic status treatments. [ImportReview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-27905) uses Checkbox, Input and Button for selectable groups. [AssistantProposal](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1346-2725) keeps comparison and the domain review slot in one set with three layouts. [AssistantFeedback](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1346-2817) uses its two-state Item master and [PublishedSources](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1346-2828) uses StudioButton. Verified master references and editable state properties. Inspected the [compact Turkish assistant comparison](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1346-2896). File validation, persistence, keyboard ordering, applying proposals and link eligibility remain source/runtime responsibilities. |
| 2026-12-08 | Revision and publication review | **Extended and verified.** [RevisionHistory](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-28016) (key `e8a21fec7bf5ad470f926c95909844132b8e3d7a`) retains NativeSelect and Button. Added the source comparison disclosure to Review and Stale. [PublicationControls](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-28111) (key `9e8162dd1add8efb98e3a090813d1269ef14b0c4`) retains PublishVisibilityRow and Input. Added website and CV snapshot disclosures to Review and Password review. Six new instances point to [Collapsible](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=248-5700). Verified all four affected variant IDs/keys, Auto Layout growth and non-overlapping set positions. Inspected the [revision review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-28031), [publication review specimen](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-29044) and [password review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-28179) at authored widths in Light and the [open states in Platform Dark and Cyan](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1385-4405). The disclosure labels represent source behavior. The full diff data, scheduling and publishing remain app-owned. |
| 2026-12-08 | Portfolio desktop sections | **Extended and verified.** Added [Skills 1280](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1370-1532) (key `2e36c267af4a6b20f66845abcd37ee6737853b52`) with two 584 px cards per row and linked Tags. Added [Languages 1280](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1370-1602) (key `642297c29425486f748d1d243906e55cff2caae5`) with three linked 384 px [language items](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=599-46184). Both inner frames use Auto Layout and keep the original Background and semantic surface/padding bindings. Preserved the original 768 px and 375 px variant IDs, keys and default values. Inspected the 1328 px [desktop specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1372-4037) in Platform Dark, Light and Cyan. The source uses a two-column container grid for the Engineer Skills section and a three-column desktop grid for LanguageCards. |
| 2026-12-08 | Portfolio Skills renderers | **Created and verified.** The portfolio presets require Cards for Designer, Freelancer, Student and Consultant, List for Retail, and Accordion for Trainer. The approved [portfolio examples](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1303-7373) already carry initial content. [Skills renderers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1376-2295) (key `043810f80a13f90e546dbe666d1f2f78b62d2dd9`) adds six editable wide/compact variants using SectionHeading, Card and Collapsible, with Geist styles and semantic tokens. Inspected [Cards / Light](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1376-2621), [List / Platform Dark](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1376-2706) and [Accordion / Cyan](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1376-2751) at 1184 px and 343 px. The configured cards use four columns at this sample width, the narrow cards stack, and Accordion shows an open item with its content. Template-specific replacement and full section parity stay in Plan 1B. |
| 2026-12-08 | Initial template compositions | **Confirmed.** Across [08.01 Personal & Portfolio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=527-314), [08.02 Business & Commerce](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1215-12593), [08.03 Technology & Products](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1215-12594), [08.04 Education & Community](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1215-12595) and [08.05 Starters & Proposed](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1215-12596), read back 64, 36, 10, 16 and 12 composition frames respectively. All 69 named pairs contain populated 1440/375 px frames, including the 17 professional portfolio pairs. Matched initial compositions for all 23 PageForge starter IDs against the repository registry. Inspected one rendered example per page (Portfolio, Olive & Ember, Tallyboard, Coach Eda and Simple starter). Every encountered top-level instance resolved to a master. Of these frames, 59 contain authored layers without top-level instances. Initial designs and branding were kept. Full page-set parity, artwork and master adoption in approved specimens stay in Plan 1B. |
| 2026-12-08 | Verification and recovery | The live file readback verified native structure and existing master keys in the changed batches. Figma changes are recoverable by removing the new masonry and Skills assets/specimens, restoring the shared carousel slides to 520/300 px and end tracks to x=0, removing the added compact preview, or removing the six review disclosures and restoring affected variant y positions to 846/824/1228. No Figma version checkpoint or external library-consumer audit was available. Storybook source was inspected. The deployed homepage could not be loaded through the web lookup. With the repository pinned Node 26.13.1, `pnpm check:docs` passed (268 Markdown files linted, zero issues) and `pnpm check:links --no-external` passed (no broken Markdown links). Runtime, library publication and Code Connect remain separate. |
| 2026-12-08 | Editor toolbar and Layout ownership | **Updated and verified.** [EditorToolbar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24180) uses the shared Header surface, semantic 16 px radius, shadow and active navigation treatment. Existing Page name, Show pages, Size and Status properties, Button links and save states retain their keys and behavior contracts. Checked [wide](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24814), [compact](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24842) and [save failure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24306) renders. The original [Header and footer section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1164-20183) and linked examples moved to [02.10 Layout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20896). Verified both set keys, all ten variant keys, nine sampled instance links and overrides, and exact before/after image matches for the dark Studio Header and public Footer. The move can be reversed by restoring the original Navigation section at index 5, x 7772 and y 343. Prototype playback and published-library updates were outside this check. |
| 2026-12-08 | Homepage Theme Lab and Section Library | **Created and verified.** The supplied homepage references are now native 1200 px and 375 px Figma variants on the existing Theme Lab and Section Library masters. [Homepage Theme Lab](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1412-2661) uses four named theme styles, six token-bound accents, and an exposed [Portfolio/CV preview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1411-2239) with four view/viewport variants and the original Atlas and Orbit assets. [Homepage Section Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1414-3350) uses result and no-match states, five editable thumbnail rows, a replaceable list slot, and an exposed [renderer preview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1413-2118) covering Cards, List, Gallery, Carousel, Accordion and Tabs at wide and compact sizes. Canonical component set keys and the six original Theme Lab and Section Library variants were preserved. Inspected Platform Dark, Light, and Cyan specimens, plus all compact renderer states. The renderer and Portfolio/CV modes are native Figma variant properties. Live filtering and theme switching remain application behavior. |

## Execution checklist

- [x] **P1A.1.1** Read checkout and design instructions, compare the mounted plan with the newer checkout plan, and retain the staged baseline and saved evidence.
- [x] **P1A.1.2** Record the foundation candidate dispositions, approved reference renders and scoped recovery path. Later waves record their own baselines.
- [x] **P1A.2.1** Verify the scoped foundations against source and close the evidenced Platform Gradient gap. Keep further preference coverage under P1A.3.1.
- [x] **P1A.3.1** Map all 22 preference groups and exact option values to existing collections, verified source values or explicit gaps.
- [x] **P1A.3.2** Build 02.17 in dependency order and verify the two customizers, pickers, ThemeLab and native Cover and Tokens & Themes links.
- [x] **P1A.4.1** Reconcile homepage candidates with current masters and source, then verify the missing reusable additions.
- [x] **P1A.5.1** Build and verify QuickLinkItem, QuickLinks and Pagination in Navigation.
- [x] **P1A.5.2** Verify the prioritized SettingsRow, SelectionActionBar, EditorToolbar, PreviewToolbar and LayoutPicker gaps and create or extend the canonical masters.
- [x] **P1A.5.3** Resolve source-derived FileUpload, MediaPicker, SortableList, ImportReview, DraftRecovery, RevisionHistory, PublicationControls, AssistantProposal, AssistantFeedback and PublishedSources against their canonical dependencies.
- [x] **P1A.5.4** Verify ContentEditor, SectionInspector, InlineEditor, CollectionEntryEditor and FieldVisibilityEditor with the existing SectionTreeItem and the shared editing dependencies.
- [x] **P1A.6.1** Verify and complete required Skills and Languages desktop variants and any evidenced portfolio section gaps.
- [x] **P1A.7.1** Create initial designs for all 16 registered portfolio examples and Yusuf's engineer reference.
- [x] **P1A.7.2** Consolidate and verify the professional portfolio collection in 08.01 with 34 desktop/mobile frames.
- [x] **P1A.7.3** Confirm initial compositions across 08.01–08.05 and address only evidenced template or dependency gaps.
- [x] **P1A.8.1** Verify each changed batch and record node links, evidence and limitations. Run `pnpm check:docs` and `pnpm check:links --no-external` for the plan.
