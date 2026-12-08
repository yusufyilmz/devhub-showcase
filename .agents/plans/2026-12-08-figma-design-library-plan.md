# MyDevStudio Figma Design Library Plan

**December 8, 2026.**

This plan owns native Figma organization, foundations, reusable components, section families, page compositions, templates, reconciliation and design approval.

## 1. Scope and execution rules

Use the [MyDevStudio Figma file](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio), the current repository, Storybook and the `mydevstudio-design-director` skill.

Maintain the following execution order:

1. Finalize the Figma design library using this plan.
2. Implement the approved designs using the [Implementation Final Plan](2026-12-08-implementation-final-plan.md).
3. Connect the finalized components using the [Code Connect Plan](2026-12-08-figma-code-connect-plan.md).

This phase is Figma-focused. React and Storybook are behavior and implementation references, not authorization to modify source code.

Read the applicable repository instructions and design skill before starting a batch. Preserve approved designs, component IDs, keys, bindings, overrides and unrelated work.

**Architecture rule:** Pages compose the design library. They do not own reusable components.

## 2. Ownership and current structure

| Figma area | Responsibility |
| --- | --- |
| `00 - Cover` | Navigation, directories, guides and linked examples |
| `01 - UI / Tokens & Themes` | Semantic tokens, themes and appearance preferences |
| `02.01–02.04` | Colors, Icons, Core and Typography |
| `02.05–02.16` | Reusable UI component families |
| `02.17 - UI / Customizers` | Theme Customizer, Component Customizer and related controls; planned |
| `02.18 - UI / Assets` | Shared artwork and decorative assets |
| `03.01–03.14` | Reusable section families |
| `04–06.02` | Marketing, Studio and Template Library compositions |
| `07` | User Website Pages |
| `08.01–08.05` | Website Templates |
| `09.01–09.07` | User Applications |
| `90`, `90.01–90.02` | Working copies and prototypes |
| `99 - Archive` | Superseded designs and historical evidence, organized by category |

Do not create duplicate component masters in page compositions. Relocate existing masters to their accepted owners when appropriate.

## 3. Platform appearance

Platform Dark is the default appearance for platform-owned interfaces. Studio remains an optional user-selectable palette.

User websites, applications and embedded previews retain their independently selected themes.

Use the shared Background component for platform decoration.

| Platform area | Background effect |
| --- | --- |
| Home | `home-orbit` |
| Login | `login-orbit` |
| Examples | `portfolio-halo` |
| Dashboard and Site Management | `aurora` |
| Site Creation | `folded-light` |
| Site Editor | `grid` |
| Preview and Publishing | `waves` |
| Studio Chat and PageForge AI | `milky-way` |
| Private, Settings and Billing | `spotlight` |
| Template Library | `portfolio-halo` |

Use restrained motion and provide reduced-motion alternatives. Keep decoration independent from foreground content and customer previews.

Native Figma specimens establish visual appearance. Runtime animation behavior belongs to the implementation phase.

## 4. Execution checklist

### P1.1 — Confirm the active batch and baseline

- [ ] Read the relevant repository instructions and design skill.
- [ ] Inspect the affected Figma families and immediate dependencies.
- [ ] Record canonical node IDs, keys, ownership, variants and open decisions.
- [ ] Use review, organize, polish or design mode as appropriate.
- [ ] Assign one writer per shared owner or destination.
- [ ] Preserve recoverable checkpoints before substantial changes.
- [ ] Re-read touched nodes before editing.

#### P1.2.1 — Heading Reconciliation

Review all Heading, PageHeading and SectionHeading components and their usage across the entire Figma library.

- [ ] Review all 21 [PageHeading variants](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=729-8113): Off, Standard, Standard accent, App page, Centered page, Cinematic and Landing.
- [ ] Review all 30 [SectionHeading variants](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-314), including responsive, display, theme-accent and library variations.
- [ ] Establish clear usage guidelines for each variant.
- [ ] Separate semantic heading levels from visual typography variants.
- [ ] Review typography, gradient accents, alignment, spacing, descriptions, breadcrumbs and actions.
- [ ] Verify desktop, mobile, wide and supported theme variations.
- [ ] Replace compatible manually constructed headings with linked component instances.
- [ ] Review heading selection across Sections, Homepage, Platform Pages, Website Pages, User Applications and Templates.
- [ ] Preserve intentional template typography and branding.
- [ ] Reconcile duplicate variants without breaking existing component references.
- [ ] Record approved variants and implementation gaps for the later React and Code Connect phases.

Complete the heading foundation review before proceeding with the Section Library and page composition reviews.

#### P1.2.2 — Page-derived reusable component review

Review reusable UI patterns discovered across Platform Pages, User Website Pages and User Application Pages.

| Candidate | Owner | Design reference | Disposition |
| --- | --- | --- | --- |
| SettingsRow / Panel | Forms / Cards | [Assistant permissions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1222-5660), [Calendar privacy](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1222-5550) | Extend existing components |
| WebsiteCard / CatalogItemCard | Cards | [Studio site card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=460-5744), [Template card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=553-38644) | Reconcile existing variants |
| SelectionActionBar | Actions | [Floating choice bar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-21629) | New candidate |
| EditorToolbar | Editors | [Editor toolbar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-17574) | Reusable composition |
| PreviewToolbar | Editors | [Device and theme controls](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-20607) | Reusable composition |
| LayoutPicker | Editors | [Layout options](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=552-17272) | Existing React equivalent |
| ProposalComparison | Editors / Chat | [AI proposed change](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-22960) | Existing React equivalent |
| BoardCardDetails | Planning | [Card details](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=570-18503) | Extend Board family |
| WeekDateStrip | Planning | [Fitness date strip](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1286-8298) | Review scheduling dependencies |
| DocumentViewer / DocumentToolbar | Displays | [CV toolbar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=469-10769) | Reuse Paper and shared controls |
| LoginForm / AccessGate | Forms | [Sign-in panel](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=534-16950) | Existing React equivalents |

- [ ] Compare candidates against existing Figma masters, React exports and Storybook stories.
- [ ] Classify each candidate as Reuse, Extend, Create or Keep Local.
- [ ] Use generic component names and appropriate library ownership.
- [ ] Reconcile Header, Footer, PreviewFrame, WizardStepper, PublishVisibilityRow and existing feedback components before introducing alternatives.
- [ ] Review desktop, mobile, theme and meaningful interaction states.
- [ ] Replace compatible page-local compositions with linked component instances.
- [ ] Preserve independent template branding and page-specific behavior.
- [ ] Record approved component contracts for implementation and Code Connect.

Do not create a new component when an existing master can support the same contract. Keep homepage-specific candidates in the dedicated Homepage Component Review phase.

### P1.3 — Design Customizers and finish Assets

- [ ] Create or complete `02.17 - UI / Customizers`.
- [ ] Use existing ThemeCustomizer and ComponentCustomizer implementations as behavior references.
- [ ] Review color, font, sizing, spacing, surface and motion controls.
- [ ] Include preview, reset, generated code and copy states.
- [ ] Reuse existing shared controls and semantic variables.
- [ ] Verify desktop and mobile layouts, long labels and supported themes.
- [ ] Add linked Cover and Tokens & Themes examples.
- [ ] Verify the original Assets masters, keys, bindings and consumers.
- [ ] Populate reserved asset categories only when approved assets exist.

### P1.4 — Review and reconcile the Section Library

Review the 83 historically inventoried section families across `03.01–03.14`, refreshing the actual inventory before execution.

- [ ] Review one section category at a time.
- [ ] Compare approved Figma designs with existing React and Storybook references.
- [ ] Review every supported layout, variant and meaningful state.
- [ ] Verify shared component dependencies, semantic variables, typography and spacing.
- [ ] Resolve inherited legacy Checkbox dependencies at the owning Forms master.
- [ ] Verify SectionHeading properties and visibility bindings.
- [ ] Keep reusable Project Cards in Cards and shared artwork in Assets.
- [ ] Preserve the approved Services pilot and existing editorial compositions.
- [ ] Verify previous Light override and contrast repairs.
- [ ] Finish missing Skills and Languages desktop specimens.
- [ ] Check responsive mixed-page spacing.
- [ ] Record a Keep, Improve or Blocked verdict for each family.
- [ ] Apply approved improvements and archive superseded alternatives.
- [ ] Reaudit affected consumers after shared master repairs.

### P1.5 — Homepage Component Review

Review the [approved homepage designs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19813) using the same methodology as the Section Library review.

Reference the [Platform Dark Storybook homepage](http://localhost:6006/?path=/story/apps-my-dev-studio-views-home-home-page--signed-in&globals=brand:platform;mode:dark), the [deployed homepage](https://mydevstudio.vercel.app/) and the existing `packages/ui/src/sections/home-section` implementation.

#### Generic component ownership

Extract reusable design concepts from homepage-specific compositions. Use generic names that describe their purpose, not the page where they first appeared.

| Existing implementation | Proposed generic design family | Owner |
| --- | --- | --- |
| `HomeHeroSection` | Hero + PageHeading | Sections / Typography |
| `HomeHeroOrbit` | Background / Home Orbit | Layout |
| `HomeWebsitesCarousel` | WebsiteCarousel | Displays |
| `HomeThemePicker` | ThemePicker | Customizers |
| `HomeThemeSection` | ThemeLab | Customizers |
| `HomeLibrarySection` | SectionLibrary | Interactive Sections |
| `HomeStudioSection` | FeatureMasonry | Displays / Interactive Sections |
| `HomeChatLauncher` | ChatLauncher / ChatComposer | Chat |
| `HomeFAQSection` | FAQ | Sections |
| `HomeCTASection` | CTABlock | Actions |
| `HomeHeader` | Shared navigation composition | Navigation |
| `HomeFooter` | Shared footer composition | Navigation / Sections |

These are proposed ownership targets. Reuse an existing compatible master instead of creating a duplicate. Preserve page-specific wrappers where they represent genuine platform composition or behavior.

#### Component review checklist

| Family | Current checkpoint |
| --- | --- |
| Hero and Cinematic PageHeading | Reviewed; verify final composition |
| Home Orbit and Background | Reviewed; verify source fidelity |
| Website Carousel | Pending |
| Chat Launcher and Composer | Pending |
| Feature Masonry | Pending |
| Theme Picker and Theme Lab | Pending |
| Section Library, Picker and Preview | Pending |
| FAQ | Pending |
| CTA Block | Desktop arrow-only design approved; verify mobile parity |
| Header and Footer | Pending |

For each family:

- [ ] Inspect existing implementations and rendered Storybook specimens.
- [ ] Identify existing compatible Figma masters.
- [ ] Review appearance, layout, properties, variants and interaction states.
- [ ] Create or improve reusable generic masters only where necessary.
- [ ] Verify desktop, tablet and mobile compositions.
- [ ] Verify theme inheritance, contrast and semantic variable bindings.
- [ ] Verify nested dependencies and meaningful component overrides.
- [ ] Record Keep, Improve or Blocked and implement approved improvements.
- [ ] Preserve previous alternatives in the Archive.

#### Homepage composition

- [ ] Preserve the existing Aurora and Home Orbit visual direction.
- [ ] Use the shared Cinematic PageHeading.
- [ ] Reuse the website preview carousel, navigation and lightbox.
- [ ] Reuse the assistant composer and chat launcher.
- [ ] Reuse the existing masonry presentation.
- [ ] Replace the Theme Lab placeholder with its actual reusable composition.
- [ ] Replace the Section Library placeholder with its picker, gallery and preview compositions.
- [ ] Preserve FAQ content and interaction states.
- [ ] Keep the Make it yours CTA with the decorative arrow only.
- [ ] Replace remaining header and footer placeholders with linked compositions.
- [ ] Use one canonical homepage layout for all supported languages.
- [ ] Review signed-in and signed-out states.
- [ ] Verify the complete responsive homepage and all component references.

Record the approved generic ownership decisions here. The implementation and Code Connect plans consume these decisions without duplicating this inventory.

### P1.6 — Finish Platform journeys

The nine platform design pages have been organized and competing screen designs consolidated. Preserve the approved canonical layouts.

- [ ] Recheck Platform Dark and assigned Background effects.
- [ ] Verify the merged My Studio dashboard and individual Site Studio.
- [ ] Verify Login and Private access.
- [ ] Verify Examples and its approved artwork/gallery composition.
- [ ] Verify Choose a starting point → Make it yours → private draft.
- [ ] Review template selection, optional applications, layouts and sections.
- [ ] Review editor Preview, Sections and Edit states.
- [ ] Review portfolio editor, CV editor and collections.
- [ ] Review visibility, menu inclusion and first publication.
- [ ] Review settings, translations, domains and billing.
- [ ] Review PageForge AI, Studio Chat and assistant states.
- [ ] Review Template Library discovery, details, previews and application.
- [ ] Preserve user-selected appearance inside customer previews.
- [ ] Review empty, loading, dirty, error, retry and access states.
- [ ] Remove or archive redundant preview fixtures after dependency checks.
- [ ] Verify saved prototype destinations and actual playback separately.

Keep the existing prototype working copies.

### P1.7 — Finish User Websites and User Applications

The numbered User Website, Website Template and User Application pages already exist.

#### User Websites and Templates

- [ ] Verify canonical Website Pages in `07`.
- [ ] Review all template categories in `08.01–08.05`.
- [ ] Verify complete page sets, matching artwork and working destinations.
- [ ] Prioritize Portfolio, Olive & Ember, Fieldnotes, Wild Grove, Mellow and Tallyboard.
- [ ] Resolve remaining page-set mismatches, missing thumbnails and placeholder links.
- [ ] Preserve registry IDs, customer branding, typography and navigation.
- [ ] Verify desktop and mobile variants.
- [ ] Reuse approved shared sections and components.

#### User Applications

- [ ] Verify existing app families in `09.01–09.07`.
- [ ] Review Management, Tasks, Productivity, Boards, Calendar, Fitness, Nutrition, Jobs and Assistant.
- [ ] Verify private owner and public visitor states.
- [ ] Preserve approved Fitness designs and meaningful workflow states.
- [ ] Verify links to reusable sections and ChatWindow components.
- [ ] Keep public demonstrations sample-only.
- [ ] Distinguish implemented, unsupported and proposal-only capabilities.

### P1.8 — Refresh Cover and complete native QA

- [ ] Update Cover directories and navigation shortcuts.
- [ ] Verify links to all numbered active destinations.
- [ ] Update reusable component and section guides.
- [ ] Verify Archive navigation and historical organization.
- [ ] Check unresolved or misplaced component instances.
- [ ] Check theme inheritance and nested overrides.
- [ ] Check canvas overlaps, clipping and container bounds.
- [ ] Verify relevant prototype links and playback.
- [ ] Record remaining gaps and explicitly accepted limitations.
- [ ] Prepare the final design handoff for implementation.

## 5. Shared review and acceptance criteria

Apply the same quality gates to UI components, Sections, Homepage components, Platform Pages, User Websites and Templates.

| Area | Acceptance criteria |
| --- | --- |
| Ownership | One canonical reusable family with a clear owner |
| Composition | Linked shared component instances |
| Properties | Meaningful text, boolean, variant, slot and swap properties |
| Appearance | Semantic tokens, correct theme inheritance and contrast |
| Layout | Correct Auto Layout, sizing, spacing and responsive behavior |
| Responsive | Relevant 320, 390, 768, 1024 and 1440 px specimens |
| Localization | Long English and Turkish content where applicable |
| Accessibility | Focus, readable contrast, keyboard behavior and zoom |
| Motion | Supported interaction states and reduced-motion behavior |
| Preservation | Original IDs, keys, meaningful overrides and historical evidence |
| Verification | Matching renders and native readback |

Keep static design verification, saved prototype navigation, actual prototype playback and browser interaction as separate evidence levels.

## 6. Preserved evidence and sources

Retain previous completed work and historical review findings. Refresh affected evidence when changing an existing family.

- December 7 review recorded 241 canvas dispositions, 64 mapped V12 references and 47 rendered or played specimens. Its 108-board view recorded 68 Keep, 38 Improve and two Blocked.
- The Section Library audit recorded 83 families, 117 master families, 381 component nodes and 1,300 resolved instances. Remaining dependency and binding findings require scoped repair evidence.
- Approved Section improvements removed 171 explicit Light overrides across 56 boards and corrected 34 contrast paint bindings.
- Platform consolidation reported 121 Platform Dark screens, 119 linked Background instances, 2,324 resolved component instances and 67 resolved prototype navigation references. Seventy-eight superseded designs were archived.
- User Website and User Application pages have been organized into their numbered categories.
- Homepage desktop and mobile heroes use Cinematic PageHeading and the shared HomeHeroOrbit motif. The desktop closing CTA has no additional orbit rings. Theme Lab and Section Library compositions still require reconciliation.

References:

- [Historical product review](https://github.com/yusufyilmz/devhub-showcase/blob/cdae9d3a4f737f5708edbf23207ea2a35b9cfe70/.agents/plans/2026-12-07-figma-final-review-plan.md)
- [Pinned review evidence](https://github.com/yusufyilmz/devhub-showcase/blob/cdae9d3a4f737f5708edbf23207ea2a35b9cfe70/.agents/plans/2026-12-07-figma-final-review-evidence.md)
- [Cover guide](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1206-1049)
- [Assets](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1210-1040)
- [Platform Alternatives](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1236-30080)
- [Archive](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=976-20180)

## 7. Evidence and handoff

Keep one compact dated Markdown record per reviewed family or screen group.

`Date | Family/owner | Figma node/key | Accepted variants | Source/story or gap | Evidence | Verdict/blocker | Next owner`

Do not create oversized inventories or duplicate existing evidence ledgers. Inspect only the active batch and its immediate dependencies.

When an implementation gap is identified, hand it off to the [Implementation Final Plan](2026-12-08-implementation-final-plan.md).

When Figma and React contracts are stable, hand off canonical component IDs, properties and approved exports to the [Code Connect Plan](2026-12-08-figma-code-connect-plan.md).

Do not modify React, publish libraries, publish Code Connect mappings or deploy during this design phase.

## 8. Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 — Baseline | Pending final closure |
| P1.2 — Foundations and UI | In progress |
| P1.3 — Customizers and Assets | Assets organized; Customizers pending |
| P1.4 — Section Library | Prior review completed; final reconciliation open |
| P1.5 — Homepage Components | In progress |
| P1.6 — Platform Journeys | Consolidated; final journey verification open |
| P1.7 — Websites and Applications | Organized; final verification open |
| P1.8 — Cover and QA | Final closure pending |

The plan is complete only when all active families have verified evidence or explicitly accepted blockers.
