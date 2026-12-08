# MyDevStudio Figma Design Review Plan

December 8, 2026

## 1. Scope

Review in three stages: **Design Library → Section Library → Pages**. The first development handoff is the portfolio builder. The wider PageForge migration remains on the roadmap. The live homepage already presents several website types; use public portfolio examples for portfolio behavior and verify signed-in flows against their sources or stories.

### Review order

The two Figma links below open divider pages. Work on the numbered pages that follow each divider. Use the P1B checkboxes for stage progress and the [review evidence log](2026-12-08-figma-design-review-evidence.md#component-review-records) for the wider review. The [UI Review Master Plan](2026-12-08-ui-review-master-plan.md) and its folder plans track the active UI and Section Library work. Page review stays queued for a later phase.

1. **Design Library (P1B.1–P1B.3).** Start at [Design System](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041). Review the **existing UI components first** (02.01–02.18). Start each family from its existing evidence, an authored-size render and a real consuming instance. Parallel reviewers can inspect controls, headings, cards and color use independently. Trace the relevant [Tokens & Themes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040) as part of each check. Record contrast on the Light and Dark components under review. Reuse the [verified legacy heading, Checkbox and catalog card repairs](2026-12-08-figma-design-review-evidence.md#december-8-2026--repairs-from-the-first-ui-component-review) when reviewing their consumers. Finish outstanding foundation checks before approving dependent sections. The [library plan](2026-12-08-figma-design-library-plan.md#execution-checklist) records its original creation batches as complete. Recheck the relevant deliverable before carrying forward a historical hold.
2. **Section Library (P1B.4).** Start at [Section Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1183-52831) once the design-library review has a disposition for each family and the dependencies of the first section are clear. Use [03.01 Services](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6757) as the approved craft reference. Then inspect Identity & Text, Portfolio, and the Work & Structured Data families used for experience and skills. Continue through the remaining categories using the refreshed inventory. Compare each renderer with realistic content at desktop and mobile sizes. Check headings, visual rhythm and linked masters across two adjacent sections before closing a category.
3. **Pages (P1B.5–P1B.9).** Begin after the section pass. Start with one published Engineer portfolio, trace it back through preview, editor and portfolio creation, then review the homepage and examples that lead into that flow. Review the other portfolio families with their own content and themes. Continue the broader website, platform and application queues as PageForge work. Keep migration-only findings visible with their intended owner and phase. A portfolio handoff lists approved dependencies and any explicitly accepted blockers for that flow.

### Visual direction for the three stages

Use the owner's [Studio Chat example](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19883) as a visual reference. The [page art-direction workflow](../skills/mydevstudio-design-director/workflows/page-art-direction.md) explains what makes the desktop and mobile compositions work and how to apply that judgment to another design.

| Stage | Visual question | Evidence to carry forward |
| --- | --- | --- |
| Design Library | Does the component have the right emphasis for its role, including quiet secondary controls? | One real-size render, its consuming context and a specific Keep, Improve or Blocked decision. |
| Section Library | Can a visitor distinguish the most important content, scan the supporting items and follow the next action? | A real-content renderer and its compact composition, with the hierarchy and spacing decisions recorded. |
| Pages | Does the complete page have a recognizable point of view, a clear first action and a deliberate mobile composition? | Desktop and mobile frame links, the chosen visual reference, and separate visual and native-construction findings. |

For a review assignment, inspect and record. For an assignment to create or update a design, carry the authorized work through the native Figma change, render inspection and any needed correction. Use the existing review record to hand off the accepted result or the precise issue that keeps it open.

### Portfolio appearance pilot after UI component review

Queue the portfolio appearance dialog for a composition pass after the existing UI component review. Use the reviewed dialog, selection controls, typography and color findings to decide which pieces already work and which need additions. Page references inform this pass; page redesign stays in stage three.

1. Open the palette launcher on the published portfolio and identify the visible choices, inherited defaults and selected state. Use the user's full-page capture for content and the actual dialog viewport for scale. Capture the target state at normal zoom when possible.
2. Follow the consuming header into ThemeToggle, AppearanceOptions, its sample-style helper and the effective CSS rules. Compare those with the Figma option, picker and dialog masters. Record a disposition for the launcher, option tile, group and dialog composition in [Plan 1A](2026-12-08-figma-design-library-plan.md#portfolio-appearance-dialog-intake).
3. Review a focused specimen showing real theme and palette choices, “Page default,” one selected alternative and type samples. Check one narrow composition with wrapping and scrollable options. Compare two genuinely different choices at a glance and verify the corresponding native bindings. Carry any ambiguous swatches into the findings.
4. Close the pilot when the correct surface is identified, the compare-and-select task reads at both widths, and each visual or coverage gap has a disposition and an owner. Reuse this method for the next family. See the [planning comparison](2026-12-08-figma-design-review-evidence.md#portfolio-appearance-comparison) and [owner-selected visual references](../skills/mydevstudio-design-director/workflows/page-art-direction.md#choose-a-reference-by-the-decision-it-supports).

### How to review one family

- Capture the canonical master and a representative instance at its authored size. Name what already works and preserve its ID, meaningful overrides and intentional brand choices.
- Identify what the user should notice or do first. For a control, check that its purpose, state and focus are clear. For a project section, check whether a visitor can distinguish the work, understand the author's contribution and find the project link. Record a specific failure and its impact before proposing polish.
- Give separate visual and native-construction findings using the [design review rubric](../skills/mydevstudio-design-director/references/design-review-rubric.md). Record **Keep**, **Improve** or **Blocked**, exact widths, themes and states inspected, and the next action. Review mode is read-only. For authorized polish, compare matched before/after renders and check a consuming instance.
- For a suspected missing component, identify the consuming node, required state or slot, nearest master and source/story. Choose **Reuse**, **Extend**, **Create** or **Keep Local** in Plan 1A. For example, an editor missing a save-failure treatment should first be checked against the existing EditorToolbar save-failure variant. Create a new master only for a demonstrated reusable gap. Link the verified result back here and recheck the original consumer.
- When a component composes other components in code, verify the corresponding Figma instance links, including the outer surface.
- Close each stage with links to its reviewed families, open issues and owners. An unresolved dependency keeps its affected consumer open. A deferred PageForge item carries its reason into the later queue.

### Token efficiency and incremental review

- Reuse existing review evidence for unchanged component families.
- Perform structural audits in batches using Figma scripts.
- Return compact summaries, counts, affected node IDs and actionable findings instead of full node hierarchies.
- Open individual nodes for canonical identity, representative evidence and suspected issues.
- Render representative variants and record the coverage actually inspected.
- On subsequent passes, recheck changed families and affected consumers.
- Do not repeatedly scan the entire Figma file for individual component reviews.
- Do not duplicate inventories, review reports or implementation plans.
- Normally run up to three independent UI families in parallel with one editor per master. Check a representative variant in Light and Dark and trace an affected instance. Expand coverage when a shared binding, override or layout is at risk. Return one batch summary with changed component links, visible changes and outstanding decisions.
- Preserve all required design quality and verification gates.

## 2. Execution checklist

### P1B.1 — Review foundations, tokens and themes

- [x] Review primitive, semantic and component variables.
- [x] Review colors, typography, spacing, radius, borders and shadows.
- [x] Verify theme inheritance and nested overrides.
- [x] Verify Light and Dark. Check a customer-selected palette when the reviewed design depends on it.
- [x] Verify Platform Dark as the default for platform interfaces and generic Website and Application designs.
- [x] Preserve independent customer themes and branded templates.
- [x] Preserve approved Fitness alternative-theme specimens and printable light CV surfaces.
- [x] Review Background, Glow, gradients and motion.
- [ ] Verify contrast and reduced-motion design alternatives.
- [x] Preserve the documented Source Serif 4 stand-in for Georgia.

**Review complete, accessibility sign-off open.** Nine criteria are closed. The remaining criterion was assessed and remains open for Emerald Light text contrast and a documented reduced-motion screen. [Measurements, affected Figma nodes and follow-up owners](2026-12-08-figma-design-review-evidence.md#december-8-2026--p1b1-foundation-review-results).

Approved platform background mapping:

| Area | Effect |
| --- | --- |
| Home | `home-orbit` |
| Login | `login-orbit` |
| Examples and Template Library | `portfolio-halo` |
| Dashboard and Site Management | `aurora` |
| Site Creation | `folded-light` |
| Site Editor | `grid` |
| Preview and Publishing | `waves` |
| Chat and PageForge AI | `milky-way` |
| Private, Settings and Billing | `spotlight` |

Native design specimens define visual appearance. Runtime behavior is verified during implementation.

### P1B.2 — Heading reconciliation

Review [PageHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=729-8113), [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-314) and other Typography components.

- [x] Refresh the historically inventoried 21 PageHeading and 30 SectionHeading variants.
- [x] Establish clear usage guidelines for every approved variant.
- [x] Separate semantic heading levels from visual typography variants.
- [ ] Review typography, gradient accents, alignment and spacing.
- [ ] Review descriptions, breadcrumbs, actions and visibility properties.
- [ ] Verify desktop, mobile, wide and theme variations.
- [ ] Resolve duplicate or incompatible variants without breaking references.
- [ ] Replace compatible manually constructed headings during consumer reviews.
- [ ] Preserve intentional template typography.

Use the [component review workflow](../skills/mydevstudio-design-director/workflows/component-review.md) for the heading sets. Complete the foundation heading review before reviewing sections and pages.

### P1B.3 — Review all UI component families

Review every UI category in `02.01–02.18`, including newly created components. Select the active folder in the [UI Review Master Plan](2026-12-08-ui-review-master-plan.md). Use its folder plan and the [component review workflow](../skills/mydevstudio-design-director/workflows/component-review.md) for each family. Link applicable earlier evidence and add verified handoffs to the [Figma UI Ready log](../../docs/designs/figma-ui-ready.md). Use the checklist below as the stage rollup.

- [ ] Review Colors and Icons, including semantic color use and icon states in a consuming control.
- [ ] Review Core, Typography, Actions and Cards.
- [ ] Review Forms, Overlays, Feedback and Layout.
- [ ] Review Planning, Socials, Editors and Displays.
- [ ] Review Navigation, Chat, Customizers and Assets.
- [ ] Record one Keep, Improve or Blocked verdict per family, with verified variant coverage, findings by severity and any evidence gaps.
- [x] Repair and verify the Core menu shortcut, Button focus specimen and narrow catalog text. [Batch evidence](2026-12-08-figma-design-review-evidence.md#december-8-2026--dropdown-button-focus-and-catalog-text).
- [x] Verify the legacy Checkbox repairs with representative consuming instances. See the [ImportReview consumer check](2026-12-08-figma-design-review-evidence.md#december-8-2026--existing-ui-components-first-parallel-review).
- [ ] Apply authorized Figma improvements at canonical masters, archive superseded alternatives after dependency checks and reaudit affected consumers.

### P1B.4 — Review the Section Library

Review the 83 historically inventoried section families across `03.01–03.14`. Refresh the inventory before execution. Use the Section Library folder plans linked from the [UI Review Master Plan](2026-12-08-ui-review-master-plan.md) for active scope and evidence. Record eligible reusable masters whose handoffs meet the [Figma UI Ready criteria](../../docs/designs/figma-ui-ready.md).

- [ ] Review one section category at a time.
- [ ] Compare existing designs with React and Storybook.
- [ ] Review every supported layout, variant and meaningful state.
- [ ] Verify SectionHeading selection and visibility bindings.
- [ ] Verify shared component dependencies, semantic variables and spacing.
- [ ] Preserve approved Services variants and editorial compositions.
- [ ] Verify previous Light override and contrast repairs.
- [ ] Verify Skills and Languages desktop specimens.
- [ ] Review responsive mixed-page spacing.
- [ ] Record Keep, Improve or Blocked for each family.
- [ ] Apply approved improvements and archive superseded alternatives.
- [ ] Reaudit affected consumers.

### P1B.5 — Homepage review

Review the [homepage designs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19813) using the generic ownership decisions from Plan 1A.

References:

- [Platform Dark Storybook homepage](http://localhost:6006/?path=/story/apps-my-dev-studio-views-home-home-page--signed-in&globals=brand:platform;mode:dark)
- [Deployed homepage](https://mydevstudio.vercel.app/)

| Family | Current checkpoint |
| --- | --- |
| Hero and Cinematic PageHeading | Reviewed; final composition verification |
| Home Orbit and Background | Reviewed; source fidelity verification |
| WebsiteCarousel | Detailed review pending |
| ChatLauncher and ChatComposer | Detailed review pending |
| FeatureMasonry | Detailed review pending |
| ThemePicker and ThemeLab | Detailed review pending |
| SectionLibrary and Preview | Detailed review pending |
| FAQ | Detailed review pending |
| CTABlock | Desktop arrow-only design approved |
| Header and Footer | Detailed review pending |

- [ ] Preserve the approved Aurora and Home Orbit visual direction.
- [ ] Verify Cinematic PageHeading.
- [ ] Reconcile the website carousel, masonry and lightbox.
- [ ] Replace placeholders with linked ThemeLab, SectionLibrary and Chat compositions.
- [ ] Verify FAQ content and states.
- [ ] Keep the desktop Make it yours CTA arrow-only treatment and review mobile parity.
- [ ] Replace remaining header and footer placeholders.
- [ ] Verify signed-in and signed-out states.
- [ ] Verify responsive layouts and localized content.
- [ ] Verify complete homepage hierarchy and component references.

### P1B.6 — Platform page reviews

Review all nine Platform design pages in `04–06.02`.

- [ ] Verify the merged My Studio dashboard and Site Studio.
- [ ] Review Login, Private access and Examples.
- [ ] Review Choose a starting point → Make it yours → private draft.
- [ ] Review template selection, optional applications, layouts and sections.
- [ ] Review editor Preview, Sections and Edit states.
- [ ] Review portfolio editor, CV editor and collections.
- [ ] Review preview, visibility, menu inclusion and first publication.
- [ ] Review settings, translations, domains and billing.
- [ ] Review PageForge AI, Studio Chat and assistant states.
- [ ] Review Template Library discovery, details, previews and application.
- [ ] Replace compatible page-local compositions with approved shared instances.
- [ ] Verify appropriate PageHeading and SectionHeading usage.
- [ ] Preserve user-selected appearance inside customer previews.
- [ ] Review empty, loading, dirty, error, retry and access states.
- [ ] Archive redundant preview fixtures after dependency checks.
- [ ] Verify saved prototype destinations and actual playback separately.

Preserve existing prototype working copies.

### P1B.7 — User Website Page reviews

Review all canonical Website Pages in `07`.

- [ ] Verify Platform Dark default styling and appropriate Background effects.
- [ ] Review page headings and section headings.
- [ ] Reconcile page-specific layouts with approved shared sections.
- [ ] Review blog, commerce, portfolio, services, pricing, CV and collection pages.
- [ ] Review Visitor Chat and access states.
- [ ] Preserve independently selected website themes.
- [ ] Verify responsive layouts, navigation and meaningful interaction states.
- [ ] Verify printable CV document surfaces.

### P1B.8 — Website and Professional Portfolio Template reviews

Review all template categories in `08.01–08.05`.

#### Website templates

- [ ] Verify complete page sets, artwork and navigation destinations.
- [ ] Prioritize Portfolio, Olive & Ember, Fieldnotes, Wild Grove, Mellow and Tallyboard.
- [ ] Resolve page-set mismatches, missing thumbnails and placeholder links.
- [ ] Preserve registry IDs, customer branding, typography and theme preferences.
- [ ] Verify desktop and mobile layouts.
- [ ] Reuse approved shared components and sections.

#### Professional portfolios

Review the [Professional Portfolios collection](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1303-7373) inside `08.01`.

| Family | References |
| --- | --- |
| Engineer | Yusuf Yılmaz, Avery Morgan, Samir Kaya |
| Trainer & Coach | Priya Shah, Elena Voss |
| Creator | Nora Hale, Kai Mendes |
| Designer | Maya Chen, Luna Ortiz, Lena Park |
| Consultant | Alex Rivera, Deniz Arslan, Noah Bell |
| Minimal | Jamie Reed, Sofía Marín, Ada Woods |
| Retail | Robin Lane |

- [ ] Compare all 17 initial designs with their actual published references.
- [ ] Use Yusuf's portfolio as the primary Engineer reference.
- [ ] Improve family-specific layouts, hierarchy and professional identity.
- [ ] Verify template-specific section renderers, section order and visibility.
- [ ] Preserve individual branding and theme selection.
- [ ] Verify project artwork and replace inappropriate placeholder imagery.
- [ ] Review experience, education, skills, languages, projects and CV presentation.
- [ ] Verify English, Turkish and Spanish specimens where applicable.
- [ ] Reconcile overlapping portfolio templates within `08.01`.
- [ ] Verify responsive behavior, source links and template registry compatibility.

Sources:

- `apps/my-dev-studio/services/examples/data.ts`
- `packages/config/src/portfolio/portfolio-templates.ts`
- [Published portfolio examples](https://mydevstudio.vercel.app/portfolios/examples/)
- [Yusuf's portfolio](https://mydevstudio.vercel.app/yusufyilmz)

For the first Engineer page comparison, use the [December 8 portfolio reference](2026-12-08-figma-design-review-evidence.md#december-8-2026--engineer-portfolio-reference-for-the-page-phase).

The initial designs are created. Exact live-page parity, renderer fidelity and theme matching remain pending.

### P1B.9 — User Application Page reviews

Review `09.01–09.07`.

- [ ] Management.
- [ ] Tasks and Productivity.
- [ ] Project Management and Boards.
- [ ] Calendar and Scheduling.
- [ ] Fitness and Nutrition.
- [ ] AI and Assistant.
- [ ] Career and Job Management.

For each family:

- [ ] Verify Platform Dark default appearance.
- [ ] Verify appropriate headings, shared controls and Background effects.
- [ ] Preserve approved alternative themes and Fitness designs.
- [ ] Verify private owner and public visitor states.
- [ ] Verify links to reusable sections and ChatWindow components.
- [ ] Keep public demonstrations sample-only.
- [ ] Review loading, empty, error, access and recovery states.
- [ ] Distinguish implemented, unsupported and proposal-only capabilities.

### P1B.10 — Cover, organization and final QA

- [ ] Refresh Cover directories, navigation shortcuts and library guides.
- [ ] Verify all numbered active destinations.
- [ ] Verify Archive organization and historical navigation.
- [ ] Check unresolved and misplaced component instances.
- [ ] Check canvas overlaps, clipping and container bounds.
- [ ] Verify theme inheritance and nested overrides.
- [ ] Verify prototype links and representative playback.
- [ ] Record remaining limitations and accepted blockers.
- [ ] Prepare the final implementation handoff.

## 3. Shared review criteria

| Area | Acceptance criteria |
| --- | --- |
| Ownership | One canonical family with a clear owner |
| Composition | Linked shared component instances |
| Properties | Meaningful text, boolean, variant, slot and swap properties |
| Appearance | Semantic variables, theme inheritance and contrast |
| Layout | Correct Auto Layout, sizing and spacing |
| Responsive | Relevant 320, 390, 768, 1024 and 1440 px specimens |
| Localization | Long content and supported locales |
| Accessibility | Focus, readable contrast and supported interaction states |
| Motion | Supported behavior and reduced-motion alternatives |
| Preservation | Original IDs, keys and meaningful overrides |
| Verification | Matching renders and native readback |

Use Keep, Improve or Blocked verdicts. Distinguish static Figma verification, saved prototype navigation, actual playback and browser interaction.

## 4. Preserved evidence

The [Design Review Evidence file](2026-12-08-figma-design-review-evidence.md) preserves historical results and the December 8 checkpoint.

## 5. Evidence and handoff

Use the folder plans linked from the [UI Review Master Plan](2026-12-08-ui-review-master-plan.md) for new UI and Section Library folder records. Keep wider design-stage evidence in the [Design Review Evidence file](2026-12-08-figma-design-review-evidence.md#component-review-records). Link supporting records when updating the stage checklist. For a component or set, use the [component workflow’s evidence fields](../skills/mydevstudio-design-director/workflows/component-review.md#4-report-findings-and-route-fixes).

`Date | Family/owner | Figma node/key | Accepted variants | Source/story or gap | Evidence | Verdict/blocker | Next owner`

Do not duplicate the component inventory from Plan 1A.

If a review discovers another missing reusable component, return that candidate to Plan 1A before approving its consumers.

The review is complete when all active families have verified evidence or explicitly accepted blockers.

Hand off approved Figma designs, variable contracts, component ownership and implementation gaps through [React implementation](2026-12-08-ui-implementation-and-code-connect-plan.md#react-implementation). Route confirmed mapping mismatches, missing eligible mappings and unresolved checks through [Code Connect](2026-12-08-ui-implementation-and-code-connect-plan.md#code-connect) after React contracts are stable.

Do not modify React, publish libraries, publish mappings or deploy during this design review phase.
