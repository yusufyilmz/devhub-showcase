# MyDevStudio Figma Library — Reconciliation & Completion Plan

**Status:** Superseded. Read-only historical record. Execute the [unified Figma library, React reconciliation and Code Connect plan](2026-12-07-figma-library-react-code-connect.md).\
**Strategy:** Audit → Reuse → Improve → Complete → Verify\
**Execution skill:** `mydevstudio-design-director`\
**Figma file:** [https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio)\
**React repository:** [https://github.com/yusufyilmz/devhub-showcase](https://github.com/yusufyilmz/devhub-showcase)

## 1. Objective

Build a complete, high-quality, editable Figma representation of the MyDevStudio UI and section library, aligned with the actual React implementations.

This is a continuation of existing work, not a redesign from scratch.

The agent must:

- Preserve completed and verified designs.
- Reuse existing Figma components and variables.
- Inspect and reconcile previously created section designs.
- Improve visual quality where justified.
- Finish missing section families, layouts, variants and states.
- Maintain consistency with React and Storybook.
- Produce designs that are professionally composed and technically reusable.

**The goal is not merely React-to-Figma parity. It is an excellent design library with verified parity for shipped behavior and clearly separated proposals for future improvements.**

## 2. Required agent skills

Before modifying Figma, load:

- `mydevstudio-design-director` for creative direction, design quality and review.
- `figma-use` for native Figma operations.
- `figma-generate-design` for building visual designs.
- `figma-generate-library` for components, variable foundations and variants.
- `figma-code-connect` when connecting native components to React, if available.
- `mydevstudio-sections` for repository section conventions.
- `mydevstudio-product-direction` for product and visual identity.

Use applicable community design techniques when they improve the result, but never override the existing MyDevStudio design system with an unrelated author's preferences.

## 3. Source-of-truth hierarchy

Apply this order when references conflict:

1. Current React implementation for shipped behavior, content schema, renderer modes and functionality.
2. Current MyDevStudio design tokens and components for system consistency.
3. Verified native Figma masters and linked instances.
4. Storybook fixtures and live section explorer for visual and interaction verification.
5. Existing Figma reconciliation reviews and pilot designs.
6. Claude-created proposals for potential visual improvements.
7. Community design skills and external inspiration.

The visual design may improve beyond the current React implementation, but those improvements must be explicitly classified as proposals until implemented in code.

Do not silently treat proposed designs as shipped behavior.

## 4. Existing Figma foundation inventory

Review these references before creating anything.

| Area | Figma node |
| --- | --- |
| Header and Footer | [106:314](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=106-314) |
| shadcn UI components | [4:6598](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-6598) |
| Typography | [0:1](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=0-1) |
| shadcn primitives | [1:22](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=1-22) |
| Icons | [4:463](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4-463) |
| Custom shared UI and palette foundations | [116:794](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=116-794) |

First inventory existing local components, component sets, text styles, effects, variable collections and bindings.

Determine which components already map to React exports and which are not connected.

Do not assume the palette count or token values from an older snapshot are still authoritative. Inspect the active configuration.

Do not create a second Button, Card, SectionFrame, typography system or palette collection when an appropriate reusable foundation exists.

## 5. Existing section references

### Original reconciliation reviews

| Family | Figma node |
| --- | --- |
| Services | [187:1038](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1038) |
| Timeline | [187:1324](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324) |
| Gallery Grid | [188:1387](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-1387) |
| Gallery review slots | [188:1388](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=188-1388) |

Also inspect the FAQ reconciliation review within the same Figma library.

### Verified pilot

[Services completed pilot](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=263-6086)

The completed Services pilot is the initial quality benchmark. Its original implementation was verified using the React renderer and responsive/theme specimens.

Preserve it unless a specific defect has been demonstrated.

### Existing batch work

[Plan 2: Identity, headings and editorial structure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6430)

[Plan 3: Media and editorial](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=271-6430)

Some Plan 2 families already have component sets and review examples. Other frames are empty. Plan 3 includes a partially populated Showcase review and empty placeholders for several families.

Inventory actual node contents rather than assuming an entire batch is complete or incomplete.

### Previous Claude proposals

| Proposal | Figma node |
| --- | --- |
| Services proposals | [283:7710](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=283-7710) |
| Services mix v2 | [284:7770](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7770) |
| About and Team | [284:7881](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881) |
| Projects and Blog | [284:8128](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128) |

These proposals contain potentially useful visual treatments and fictional example content.

They are not automatically production-ready.

Review each against the actual React content model, theme system and native Figma component conventions before reuse.

## 6. Phase 0 — Full reconciliation and inventory

Before creating or modifying section masters, inventory the current repository and Figma library.

For every authorable section family, capture:

- Registry ID and source component.
- Renderer layouts, variants and modes supported by React.
- Storybook fixture and relevant interaction states.
- Existing Figma review node IDs.
- Existing native master component IDs.
- Existing proposal node IDs.
- Nested instances and variable bindings.
- Responsive and theme coverage.
- Code Connect status, where applicable.
- Missing functionality or evidence.

Classify each family as:

**Verified:** Native master and required specimens exist and pass the current checks.

**Improve:** Existing work is useful but needs visual or structural correction.

**Partial:** Some components, modes or specimens exist.

**Missing:** No meaningful implementation exists.

**Proposal:** Creative design exists but is not part of the shipped renderer.

**Blocked:** Required source, tool capability or validation cannot currently be established.

Deliver an inventory matrix before beginning bulk implementation.

The inventory must distinguish source-code section families from utility directories and editor infrastructure. Do not rely on an old count of 66 or 67.

## 7. Phase 1 — Core collections and interaction

Start here, even though Services is already complete.

Execution order:

1. Services: validate the completed pilot and preserve its original reference.
2. Timeline: reconcile the existing review, proposal and shipped renderers; create or improve the missing native master.
3. Gallery Grid: reconcile gallery, masonry, carousel, cards, media and lightbox cases.
4. FAQ: reconcile the existing review and native interactive disclosure states.
5. Continue remaining core collection/interaction families identified from the registry and original plan.

For every family, reuse existing shared section foundations and the correct nested Card, Button and icon instances.

Where a visually better proposal exists, preserve the shipped example and put the enhancement beside it, clearly marked as a proposal.

Only mark the family complete after inspecting the actual component master, not merely its review frame.

## 8. Phase 2 — Identity, headings and editorial structure

Continue using the existing Plan 2 Figma work.

Start by validating existing masters for:

- Heading
- Text
- Legal Text
- Table of Contents

Then complete or improve:

- About Hero
- About
- Hero
- Profile
- Team
- Quickstart

Inspect all additional relevant authorable families from the registry.

Use the Claude About and Team proposal as a visual reference, not as the implementation contract.

Preserve the expected section wrapper behavior, supported layouts, heading hierarchy, content slots, and responsive typography.

## 9. Phase 3 — Media and editorial

Continue from the existing Plan 3 section.

Start with Showcase because it already contains a review and linked fixtures.

Then complete:

- Video
- YouTube
- Instagram
- Pinterest
- Blog Page
- Posts Grid
- Clients
- Awards

Inspect other media/editorial families in the current registry and include them in the inventory.

Special attention:

- Image aspect ratios and valid media URLs
- Missing media and failed media states
- Gallery/lightbox behavior
- Carousel scroll affordances
- Embedded media boundaries
- Responsive masonry and grids
- Text readability
- Reduced-motion behavior

Reuse the Projects and Blog proposal where its composition is stronger and compatible with the source model.

## 10. Phase 4 — Remaining section families

Continue through all remaining authorable families in registry order or according to dependency grouping.

Suggested groupings:

- Portfolio, projects and work experience
- Testimonials, reviews and social proof
- Pricing, plans and conversion
- Contact, forms and navigation
- Commerce, property and menus
- Skills, statistics and structured information
- Dashboard, calendars and app-specific experiences
- Custom and specialized sections

Confirm which families are authorable, which are internal infrastructure, and which belong to PageForge or app-specific views.

Do not create duplicate section families simply because their React implementations share a renderer.

Do not omit a section because its design appears similar to an existing one.

## 11. Per-family implementation workflow

For each family:

**Step 1: Inspect**

Read source component, supported layouts, fixtures and existing Figma nodes.

**Step 2: Decide**

Choose one of: preserve, improve, complete, create, or block.

Record the reason.

**Step 3: Explore**

Use Design Director to evaluate visual hierarchy, composition, readability, distinctiveness and usability.

Produce a new proposal only when it offers a meaningful improvement.

**Step 4: Construct**

Create or update native Figma components using Auto Layout, reusable instances, text/component properties, semantic variables and appropriate variants.

Bind to existing foundations. Never introduce parallel token systems.

**Step 5: Cover variants**

Represent all supported shipped layouts using the same fixture where practical.

Use real component properties and variants rather than disconnected copies.

**Step 6: Responsive and themes**

Use 1440, 768 and 375 px review widths, matching the successful Services pilot.

Test Page Default Light, Page Default Dark and an alternate palette/theme such as Copper Light.

Include long Turkish text where it stresses layout or localization.

**Step 7: States**

Include applicable default, hover, pressed, focus, disabled, empty, loading, error, expanded or selected states.

Not every component requires every state. Follow its actual interaction contract.

**Step 8: Visual review**

Take screenshots and critique the rendered result for:

- Typography hierarchy
- Spacing rhythm
- Alignment and proportions
- Visual originality
- Accessibility and contrast
- Mobile composition
- Theme consistency
- Meaningful motion

Fix defects before proceeding.

**Step 9: Structural review**

Verify actual component masters, nested instances, variable bindings, text properties, component states, Auto Layout and editability.

A visually accurate screenshot is insufficient if the structure is incorrect.

**Step 10: Handoff**

Record native node IDs, React source references, Storybook evidence, changed or reused assets, known differences and verification results.

Mark the family verified only when both the visual and structural gates pass.

## 12. Design quality rules

The design must feel like MyDevStudio: refined, modern, expressive and purposeful.

Use the current repository's `DESIGN.md` and design-direction skill as the visual authority.

Avoid:

- Generic AI dashboard aesthetics
- Excessive cards without meaningful hierarchy
- Repetitive layouts across unrelated families
- Arbitrary decoration
- Unnecessary gradients or motion
- Flat screenshots pretending to be components
- Duplicate variables, typography styles or components
- Empty or misleading previews
- Fictional features presented as shipped behavior

Creative proposals may introduce new compositions, but must be visually compelling and clearly separated from source-faithful specimens.

## 13. Verification and quality gates

Two independent checks are required.

### Gate A — Design quality

Assess composition, typography, spacing, hierarchy, originality, responsive behavior, content realism, accessibility and consistency.

### Gate B — Native Figma craftsmanship

Assess component master quality, variants, properties, variable bindings, reusable instances, Auto Layout, meaningful layer names and component hierarchy.

Also check source parity separately.

The agent must not use a numeric score alone as proof of quality. Identify concrete problems and repair them.

If live Storybook or interaction verification is unavailable, state that explicitly rather than claiming it passed.

## 14. Progress and execution rules

Complete work in small family-sized batches.

Before implementing a batch:

1. Read the current inventory.
2. Inspect existing nodes.
3. Select the next incomplete family.
4. Confirm the smallest useful implementation scope.

After each family:

1. Record status.
2. Save Figma node references.
3. Update the inventory.
4. Record verification evidence and open differences.
5. Continue to the next incomplete family.

Never restart the entire library because an individual family fails.

Preserve existing finished reviews and masters. Avoid destructive changes, duplicated canvases and speculative bulk creation.

## 15. Deliverables

The completed work should contain:

- A reconciled inventory of every current authorable section family
- Native editable Figma masters with meaningful variants
- Linked responsive and theme specimens
- Preserved shipped-renderer reference designs
- Separate visual proposals when appropriate
- Consistent shared component usage
- Verified token/style bindings
- Code Connect mappings where supported and in scope
- A progress tracker showing completed, partial, missing and blocked families
- A final evidence report for each completed batch

## 16. First execution

Begin with **Phase 0**, not a new Figma design.

Inspect the completed Services pilot and existing Figma foundations.

Then audit Timeline, Gallery Grid, FAQ and the previously generated Claude proposals.

Create the reconciliation matrix and identify the first genuinely incomplete family.

Proceed with the first incomplete family using `mydevstudio-design-director`, respecting the two quality gates.

Do not rebuild Services or recreate foundation components unless the audit demonstrates a specific problem.

**Success means the agent improves and completes the existing MyDevStudio library, not that it produces the maximum number of new Figma frames.**

---

## 17. Progress tracker (live)

Repository snapshot: `main` @ `d2cd6148` plus staged Services editorial work. Registry: `packages/config/src/sections/authorable-sections.ts` — **48 authorable families** (directories such as `collection-view`, `renderers`, `editors`, `section`, `studio`, `item-media`, `live-section-preview`, `section-library`, `portfolio-sections` are infrastructure, not families).

Figma page: `MyDevStudio UI` (`116:794`). Foundations reused, not recreated: SectionFrame `117:410`, SectionHeading `117:332`, Card `117:474`, Button `118:856`, variables `MyDevStudio · Storybook` (Light/Dark/Cyan), `MyDevStudio · Palette Pilot` (10 palettes), `MyDevStudio · Layout` (spacing s/sm/md/lg, radius/xl).

### Phase 0 inventory matrix

| Family | Renderers (React) | Figma master | Review | Proposal | Status | Next smallest step |
| --- | --- | --- | --- | --- | --- | --- |
| services | cards (+ editorial layout), list, gallery, carousel, accordion, tabs | `262:6256` + Item `262:5874` | `263:6086`, `187:1038` | `283:7710`, `284:7770` | **Verified** (preserved) | Editorial layout (`services-editorial`, staged in repo) not yet in Figma |
| timeline | timeline, list, cards | `308:8060` + Collection `308:7864` + Item `306:7788` | `311:8026` (new), `187:1324` (preserved) | `306:7789` ledger, `187:1624` markers | **Superseded** — creative direction = Sonnet 340:11962 (Opus-refined 352:13498); 306:7770 kept as parity reference | Code Connect pending |
| gallery-grid | gallery (image grid), masonry, carousel, cards | none (review-local slots `188:1388`) | `188:1387` | — | Partial | Native master next |
| faq | accordion, cards, list; layouts faq-stacked / faq-reversed | none | `188:2259` | — | Partial | Native master with disclosure states |
| heading | list | `272:7439` | `272:6438` | — | Partial (re-validate) | Inspect specimens vs SectionHeading |
| text | text, list | `272:7582` | `272:6444` | — | Partial (re-validate) | — |
| legal-text | text, list | `272:7780` | `272:6446` | — | Partial (re-validate) | — |
| table-of-contents | list | `272:7943` | `272:6448` | — | Partial (re-validate) | — |
| showcase | gallery, masonry, carousel, cards | `271:7247` | `271:6433` | — | Partial (re-validate) | — |
| about-hero, about, hero, profile, team, quickstart | see registry | empty placeholders in `272:6430` | empty | about/team `284:7881` | Missing | Phase 2 |
| video, youtube, instagram, pinterest, blog-page, posts-grid, clients, awards | see registry | — | empty frames in `271:6430` | projects/blog `284:8128` | Missing | Phase 3 |
| projects | projects view | — | — | `284:8128` | Proposal only | Phase 4 |
| studies, work-experience | timeline, list, cards (timeline view) | — | — | — | Missing — **reuse Timeline Collection/Item** | Check own wrappers before creating |
| accordion, careers, calendar-link, contact-form, contact-info, cta, custom, dashboard, features, how-to, map, menu, newsletter, plans, pricing, property, shop-items, social-links, stats, tabs, technical-skills, testimonials | see registry | — | — | — | Missing | Phase 4 groupings |

### Completed family evidence

**Timeline — Reopened (2026-12-05): structure passes, visual quality does not yet beat the original reference 187:1324**

- Masters shelf `306:7770` (x 0, y 18400): `MyDevStudio / Sections / Timeline` `308:8060` (7 variants: Timeline × 1440/768/375/375 TR/768 center, List 768, Cards 768); `Timeline / Collection` `308:7864` (Timeline/List/Cards, plugs into SectionFrame `children`); `Timeline / Item` `306:7788` (Style=Timeline|Card; props Title, Period, Body, Show period).
- Review/handoff `311:8026`: 1440 Light, 375 Light, 768 Dark, 375 Copper Light TR, List, Cards, Alignment center, proposal side-by-side, handoff notes.
- Reused: SectionFrame plain·contained `117:338` (exposed instance), SectionHeading level=2 `117:317`, Card default·plain `117:420`; colour roles bound to Storybook variables; padding/gap bound to Layout spacing.
- Gate A: no red findings; Turkish 375 wraps without clipping; Dark/Copper resolve via modes. Yellow kept as parity note: `alignment=center` centres text but keeps the left rule (matches CSS).
- Gate B: 0 unbound solid fills/strokes, 0 broken instances across Item/Collection/Section/proposal.
- Known drift: heading uses SectionHeading master's 32px title; explorer `.library-section` applies `clamp(27px,3vw,42px)`.
- Proposal (not shipped): `MyDevStudio / Proposals / Timeline ledger item` `306:7789` — period in Geist Mono gutter + primary marker.
- Not verified: runtime interaction (static list), Code Connect for TimelineSection (pending).
- Ten-step: 1 PASS, 2 PASS, 3 PASS, 4 N/A (static, empty renders null), 5 N/A (no motion), 6 N/A, 7 N/A, 8 PASS, 9 N/A, 10 PASS.

### Quality rule (user, 2026-12-05)

The original reference for each family is the **minimum visual-quality baseline**. Reusability and React parity are necessary but do not prove good design. A family is complete only after before/after screenshots (desktop + mobile) show the new design is noticeably better than the reference, with Dark and Copper verification restored. Gallery Grid is on hold until Timeline passes this rule.

**Timeline redesign — paused mid-way (2026-12-05).** Done: Item `306:7788` Style=Timeline now owns the rail (node `Rail above`/`Rail below` props, period-first mono label in primary, 22px title, 6px inner rhythm, 40px between milestones); Style=Card uses the same hierarchy; Collection `308:7777` no longer draws a left border. Section variants resized to 1200/688/335 with per-breakpoint heading scale. **Open:** 1440 split (SectionFrame instance would not accept a horizontal override — needs a wrapper or a SectionFrame `layout=split` variant), centred-block width, review frame `311:8026` still shows pre-redesign notes, before/after evidence not yet presented. These are design-target changes vs the shipped CSS and need a React follow-up.

### Proposal enhancement track (user, 2026-12-05)

Sonnet proposals `284:8128` (Projects + Blog) and `284:7881` (About + Team) are the **approved creative baseline** for composition. Originals stay untouched; enhanced copies sit beside them for comparison, using existing components, Storybook/Palette variables and Layout tokens. Done only when both the visual-quality and component-quality reviews pass.

#### Projects (Sonnet 284:8128 → enhanced) — premium finishing pass, Phase 5 reached (2026-12-05)

- Baseline (preserved, untouched): `284:8131` 1440 Light, `284:8178` 375 Light, `284:8225` 1440 Dark.
- Enhanced container `318:8455` (right of the original): `320:8568` 1440 Light, `320:8719` 1440 Dark, `320:8862` 375 Light, `322:9120` States and motion.
- Composition lock kept: pill → two-tone headline → subtitle; featured card (720 cover left / info right); two-up row; mobile stack.
- Finishing deltas: ambient primary glows + faded dot-grid texture; Card `elevated` surfaces (radius 24) for depth; inner-rim media frames; real fixture artwork per project (Orbit / Signal / Atlas) replacing the repeated ring motif; type scale 68/40/24 with Geist Mono meta lines; brand-tinted Badge pills; StudioButton primary + arrow links; Hover/Focus variants with Smart Animate; motion table with reduced-motion fallback.
- New components: `MyDevStudio / Proposals / Project card` `318:8692` (Layout Standard/Featured/Compact × State Default/Hover/Focus; props Title, Description, Meta, Link label, Artwork swap); `MyDevStudio / Sections / Showcase / Media / Atlas` `318:8458` (copy of review-local artwork; original preserved).
- Visual verdict: **PASS** at 1440 Light, 1440 Dark and 375 Light vs matched originals — stronger depth, hierarchy, affordances and media, composition unchanged. Yellow: fixed-colour artwork is bright on Dark (intentional media exception); 768 specimen not built.
- Native construction verdict: **PASS** — 0 broken instances, 0 unbound paints in scope; reuses Card, Badge, StudioButton, icon/arrow-right, Showcase media.
- Pre-existing foundation gaps (not changed): `Card / Pattern` dot texture uses raw fills; Badge/StudioButton masters render Inter while sections use Geist.
- React parity: Proposal (no shipped Projects renderer matches this composition).
- Next: Blog (same frame family), then About and Team from `284:7881`.

### Section Plan 5 proposals (2026-12-05)

"Plan 5" is the careers/learning/structured-content group from the section plans, not a phase of this plan. Status **Proposal, awaiting user review** (not Verified). Boards: Careers `325:9194`, Dashboard `325:9324`, How To `325:9471`, Property `325:9596`, Social Links `325:9697`, Studies `325:9827`, Technical Skills `325:9921`, Work Experience `325:10020`.

- Done: 1440 Light/Dark and 375 Light from `section-example.ts` fixtures; item component sets (Layout=Wide/Narrow × State=Default/Hover); solid fills and strokes bound to Storybook variables.
- Open: 768, Copper, long Turkish copy, focus/pressed/empty states, hover prototype wiring, text styles and spacing variables, SectionFrame/SectionHeading reuse, other renderer layouts, Code Connect, React implementation.
- Eyebrow labels are new proposal copy with no content field in React.
- Projects finishing-pass board `324:9042` (kept, unfinished): narrow specimens render solid tag/arrow tints.

### Original Section Plans 4 and 6

The original **MyDevStudio Figma section plans** brief and the current [authorable registry](../../packages/config/src/sections/authorable-sections.ts), [built-in renderer registry](../../packages/config/src/sections/section-registry.ts), and [preview fixtures](../../packages/ui/src/sections/live-section-preview/preview-examples.ts) define this scope. The original plan numbers are separate from the reconciliation phases above.

| Plan | Original scope |
| --- | --- |
| **4 · Offers, contact, and conversion** | CTA, Pricing, Plans, Shop Items, Menu, Contact Form, Contact Info, Newsletter, Calendar Link, Map |
| **6 · Built-in portfolio and preview views** | About Me, CV, Education, Experience, singular `project-section` (PortfolioProjectsSection), Referral, Review, Skills, Summary. The brief also specifies a Languages preview where applicable. |

Review uses the signed-in testimonial moderation queue. Referral is the portfolio-facing testimonial section. The built-in Projects review uses the singular folder and the published portfolio's public filter. Plan 3 owns the authorable Projects section. Newsletter links to an external signup. Contact Form opens the visitor's email app. Missing or unsupported behaviors should be annotated in the handoff.

The [comparative review and finishing gate](../skills/mydevstudio-design-director/workflows/premium-finishing-pass.md#reference-roles) governs this pass. Sonnet's strongest compositions set the craft benchmark. Opus's renderer mapping, alternative layouts, and explicit evidence set the handoff benchmark. Preserve the original references and establish the visual hierarchy, surfaces, depth, typography and mobile order before expanding component variants. Require named text styles, readable 375 px secondary copy, compositional variety, and matched screenshots after technical changes. Keep Plan 5 repairs tracked in its existing section.

**Work execution instruction:** Read Design Director and the official Figma prerequisites. Audit the source registry, fixtures, and current Figma progress for the plans above. Build or reuse native masters in separate labeled review areas in the existing Figma file. Compare the composition against the closest reference, finish a visual specimen, then reuse live components, semantic variables, text styles and Auto Layout to build the responsive and state coverage. Check 1440, 768 where layout changes, 375, light, dark, a Copper specimen and long Turkish copy where useful. Record before and after frames, master and review links, renderer differences, and whether interactions are static, wired in Figma, or checked in React or Storybook. Report all incomplete coverage in the family handoff.

### ChatGPT Work execution evidence (2026-12-05)

- [Plan 4 review board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=329-9547) contains the ten conversion families. [Plan 6 review board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=329-9551) contains the nine original portfolio folders and Languages preview. All work sits beside the existing library.
- Source checked in checkout `d2cd6148` with pre-existing local changes. Reference review found real variant sets, linked instances and shadows across the eight Plan 5 boards. The text-node audit found zero applied named text styles on those boards. Screenshots of Dashboard, Property and Work Experience confirmed the repeated cool surface treatment and small secondary text. The originals remain reference artifacts.
- Each family has 1440, 768 and 375 Light specimens, 1440 and 375 Dark, and 768 Copper. The Figma read-back checked 120 primary specimens and found no text outside their viewport bounds or broken links among the 96 nested instances in the new masters. Named Geist styles cover new section text. The masters expose Title and Supporting text and reuse existing controls, palette bindings and media where they fit. Turkish specimens cover Pricing, Contact Form, Newsletter and About Me.
- Visual comparisons used the shared CTA master, approved Sonnet references and selected local Storybook captures. CTA gains a split action treatment, Pricing emphasizes price scanning, and Shop Items leads with artwork. The built-in Experience proposal uses a simpler timeline treatment than the shipped stack of role folders. The selected Storybook stories use different fixture or canvas settings in places, so those comparisons are directional.
- Local Storybook rendered 19 family stories and five alternate stories at 1440 Light, 768 Dark and 375 Light. Captured representative desktop and phone baselines. The browser confirmed rendered links and the disabled contact form preview. At 375 px with reduced motion, keyboard activation deferred the Map embed until opt-in, showed a busy and disabled state, and reached ready with a simulated provider. Full Figma prototype playback, the full renderer matrix, and Code Connect remain open. The connector rejected native prototype authoring on the available node types, so the Figma state examples are static.
- Alternative specimens include pricing comparisons, contact split and stacked form, menu list, shop gallery, contact and calendar lists, education list and disclosure, experience horizontal and list plus a phone-width role folder stack, public project list, skills cards and disclosure, Languages list, and featured Summary. Coverage of the remaining collection renderers and a runtime Languages story is open.

| Plan | Family | Review | Master |
| --- | --- | --- | --- |
| 4 | CTA | [330:9564](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=330-9564) | [330:9527](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=330-9527) |
| 4 | Pricing | [330:9764](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=330-9764) | [330:9676](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=330-9676) |
| 4 | Plans | [331:9928](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-9928) | [331:9873](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-9873) |
| 4 | Shop Items | [331:10187](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-10187) | [331:10081](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-10081) |
| 4 | Menu | [331:10488](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-10488) | [331:10418](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-10418) |
| 4 | Contact Form | [331:10732](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-10732) | [331:10647](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-10647) |
| 4 | Contact Info | [331:11150](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11150) | [331:11110](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11110) |
| 4 | Newsletter | [331:11286](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11286) | [331:11249](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11249) |
| 4 | Calendar Link | [331:11438](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11438) | [331:11395](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11395) |
| 4 | Map | [331:11611](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11611) | [331:11544](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11544) |
| 6 | About Me | [331:11969](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11969) | [331:11914](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-11914) |
| 6 | CV Download | [331:12160](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12160) | [331:12120](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12120) |
| 6 | Education | [331:12297](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12297) | [331:12260](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12260) |
| 6 | Experience | [331:12433](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12433) | [331:12390](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12390) |
| 6 | Portfolio Projects | [331:12635](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12635) | [331:12580](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12580) |
| 6 | Referrals | [331:12796](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12796) | [331:12765](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12765) |
| 6 | Reviews | [331:12941](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12941) | [331:12877](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-12877) |
| 6 | Skills | [331:13166](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-13166) | [331:13111](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-13111) |
| 6 | Summary | [331:13359](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-13359) | [331:13295](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-13295) |
| 6 | Languages preview | [331:13565](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-13565) | [331:13543](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=331-13543) |

## 18. Shared UI integration and coverage gate (2026-12-06)

**Goal:** Give every eligible visual export in `packages/ui/src` a traceable design disposition and connect verified reusable Figma designs to their current public imports.

**Status:** Phase 1 structural inventory started. Phase 2 is gated on completion and review of the audit. Phase 3 is gated per design family.

**Evidence:** [Shared UI coverage audit](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-06-figma-ui-coverage-audit.md) and [source-to-design evidence ledger](2026-12-06-figma-ui-coverage-audit.json) (3 MB; search with `pnpm --silent lookup ledger "<query>"` or `jq` per [Figma ledgers](../../docs/designs/figma-ledgers.md)).

### Phase 1 — Inventory, compare and review

1. Freeze the reviewed working-tree snapshot, including existing staged, unstaged and untracked mappings. Enumerate source-owned visual declarations from the current source, resolve public barrels and wildcard entry points from `packages/ui/package.json`, and list internal visual exports, technical exclusions and vendor re-exports separately.
2. Read the live Figma UI, Sections, Pages, Templates, Components, Primitives and Icons pages. Record the page, actual node type, exact ID, variant/property definitions and linked master IDs where available. Treat archived content as historical evidence. Retain the original footer references. Only count source ownership corroborated by the source and Figma evidence.
3. For each family, compare the effective variant and size options, state behavior, slots, breakpoint/layout behavior and defaults. Capture the precise source ranges and Figma IDs used for the check. Open a focused finding for each material gap, duplicate or unproven match. Track renderer behavior, visual review and Code Connect publication independently.
4. Review the documented inventory and triage with the user. Resolve product decisions and approve the order of native work before starting Phase 2. Continue independent evidence gathering while waiting for an unrelated decision.

### Phase 2 — Native design completion

- **P2.1: Core shared UI.** Start with verified gaps in buttons, inputs, radio/select controls, overlays, navigation and feedback. Inspect the current master and its consuming instances before choosing a change. Reuse the existing semantic variable collections, named typography and nested masters. Verify variants, default and optional property behavior, focus, disabled/validation states and keyboard or reduced-motion implications where the source exposes them.
- **P2.2: Sections.** Use current renderer branches, registry options and Storybook fixtures. Preserve the active Services pilot and existing approved IDs. Compare relevant 1440, 768 and 375 px layouts, Light/Dark, an alternate palette, and long Turkish copy where applicable. Log exact master, variant, instance and specimen IDs together with screenshot links and any runtime checks.
- **P2.3: Layout and feature components.** Reconcile remaining source layouts plus the footer, including its breakpoints and platform/profile variations. Keep the existing footer and code-backed references until the native replacement compares correctly at relevant desktop and mobile widths and existing consumers are verified. Preserve approved page and template compositions and their IDs.
- **P2.4: Review.** Read back every edited master and its dependents. Record the applicable property/variant combinations, instance links, variable/style bindings, responsive evidence and independent review. Escalate only material product decisions or permissions. Preserve a blocked family while independent work proceeds.

### Phase 3 — Code Connect and verification

- For each verified design family use the current manifest and source to confirm imports. Follow [Button.figma.ts](../../packages/ui/src/actions/button/Button.figma.ts) and [figma.config.json](../../figma.config.json). Create or update colocated parserless `.figma.ts` templates with exact Figma targets, unique IDs, correct emitted JSX and dynamic child/slot rendering. Record why a design-only property is omitted from code.
- Record the resolved Code Connect CLI version. Parse each changed template and then the configured set using `figma connect parse --config figma.config.json --dry-run --exit-on-unreadable-files` with that CLI. Verify the generated JSX with actual package imports and props. Run targeted package checks for any resulting code changes and record command exit status and output. Use the [official CLI reference](https://developers.figma.com/docs/code-connect/cli-reference/) for supported flags.
- Publishing a Figma library or Code Connect connection, enabling a GitHub integration, pushing, staging, committing, or deploying requires explicit authorization. A project with existing Dev Mode snippets can be inspected read-only if permitted. Keep local parse, Dev Mode display and production rollout as separate evidence.

### Integration verification

| Gate | Required evidence | Status |
| --- | --- | --- |
| Source census | Checkout hash, working-tree source digest, exact declarations, public entry points and mapping templates | See audit ledger |
| Live Figma read-back | Exact page and node IDs, types, active vs archived ancestry, properties and reported retrieval errors | See audit ledger |
| Full contract review | One disposition for every visual declaration and reviewed source/Figma states and responsive behavior per applicable family | In progress |
| Audit review and design authorization | Recorded review and triage, with ambiguous legacy assets resolved or held | Pending |
| Native design acceptance | Component/variant IDs, bindings, nested instances and comparative visual evidence | Gated on audit review |
| Code Connect | CLI parse, emitted JSX/type validation, applicable package checks and isolated diff | Gated per verified design |
| Documentation | Targeted Markdown checks, local link check and source catalog check | See audit checks |
| External changes | Explicit user authorization and read-back for each approved external action | Pending |

### Scope and rollback

Current source, semantic token definitions and actual Figma structure govern the integration. Page-only visual work stays in the corresponding page plan. File-level providers, portals, routing, and pure vendor passthroughs receive source dispositions without native design tasks. Escalate cases where promotion would change approved styling or shares an active master with unrelated work. Prefer additive changes and retained references until dependent instances and mappings pass review.

## Execution checklist

- [x] **W.1** Reconciled original Plan 4 and 6 against the active registries and Figma inventory.
- [x] **W.2** Created native proposals and responsive, themed specimens for all designated families and Languages.
- [x] **W.3** Reviewed the compositions and confirmed reusable masters and text properties by Figma node read-back.
- [ ] **W.4** Finish renderer coverage and verify source fidelity for every alternate layout, locale and state.
- [ ] **W.5** Verify Figma interaction playback and approve the visual direction before moving proposals into the shipped library.

- [x] **P1.1** Verify the checkout, document existing work and enumerate source-owned visual declarations, public imports and technical exclusions.
- [x] **P1.2** Read live Figma structure for the scoped and auxiliary pages and verify each existing mapping target and code import.
- [ ] **P1.3** Resolve remaining candidates and review each family's props, variants, states and responsive behavior with documented evidence.
- [ ] **P1.4** Run the audit consistency checks and capture the documentation and catalog check outcomes.
- [ ] **P1.5** Review the audit and settle the native design queue with the user before Phase 2.
- [ ] **P2.1** Complete and verify missing core reusable UI, preserving approved masters and dependencies.
- [ ] **P2.2** Complete and verify current section renderer and state coverage.
- [ ] **P2.3** Complete and verify remaining layout and feature masters, including native footer replacement criteria.
- [ ] **P2.4** Review the changed masters and linked consumers against the audit acceptance evidence.
- [ ] **P3.1** Author or correct colocated templates only for verified designs and actual public imports.
- [ ] **P3.2** Parse templates, type-check emitted JSX and run applicable project checks.
- [ ] **P3.3** Record any separately authorized publish, staging, commit, push or deployment work and verify the resulting state.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | Read the repository and app guidance, create-plan workflow and existing Figma plans. Verified the selected main checkout at a3209b27149d. Parsed 712 implementation modules and indexed 721 unique visual declarations in the evidence ledger. |
| P1.2 | Live Figma read-back of the scoped and auxiliary pages, 70 active mapping nodes, 82 resolved public import references and 70 unique parsed template IDs. Read live React mapping output for Button, Card and Services. Exact IDs and property evidence are in the audit ledger. |
