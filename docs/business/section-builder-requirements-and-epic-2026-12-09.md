# MyDevStudio — Section Builder requirements and implementation epic

Prepared 9 December 2026. **Planning deliverable; implementation remains Not started.**

- [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52)
- [Section Builder task board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb56813db715000ca2576752)
- [Component capability parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867)
- [Complete family migration register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99)
- [Complete component-source inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db)

## Decision

Build the reusable section foundation before expanding Page Builder composition. Preserve the full existing Background and Card capabilities, reuse the completed SectionHeading, extend current shared layout parts, and replace the component-builder flow with real section document authoring. Prove Services, Gallery and FAQ before broad catalogue conversion. Execute that conversion through existing SEC-CC category tasks.

The main tradeoff is the time this foundation and catalogue conversion adds before external customer use. Bound the engine to registered section parts and named slots; do not expand it into arbitrary HTML/CSS programming. The full requested conversion remains an explicit finish line while applicable pilot release checks remain separate.

## What was created and updated

One new epic, twelve task cards (PFG-129–140), three detailed reference pages, a Section Builder board and two linked epic boards were created in Notion. The MVP plan now places this selected workstream first. Ten existing Page Creation & Editing cards and the Section Library parent plus fifteen category cards have explicit dependency or migration additions. Existing task statuses, original Epic fields, assignees and dates were preserved.

## Verification actually performed

Current GitHub source and PR #233 inventories were inspected. Live Figma metadata for Editors & Customizers and ComponentCustomizer plus one rendered ComponentCustomizer overview were read. New planning pages/tasks were read back, dependency links checked, exact Background/Card option coverage compared to the source manifest, and family/component/retirement counts reconciled. The current task views contain twelve Section Builder records and seventy launch-work records; the nine-epic dependency graph is acyclic.

No application code was changed. No application tests, build, database migration, Storybook run, deployment or new Figma design was performed. These remain implementation tasks with explicit verification criteria. The separate audit reports in the delivery pack describe source-review coverage and limits.

---

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Parent migration work: [SEC-CC · Section Library implementation & Code Connect](https://app.notion.com/p/43131f7bdb56816fadf0f7e45a0bff72).

**Selected engineering workstream · 9 December 2026.** Build the Section Builder foundation before expanding Page Builder composition. Extend the shared section components; convert the component-builder flow into real document authoring; create its native Figma design from Editors and Customizers; then revise the complete PR #233 section catalogue. Preserve every underlying Card and Background variant and setting.

## Outcome

An owner can compose a section from registered parts, choose layouts and complete visual options, edit content, save/reload, and reuse the result through PageForge. Existing sections use the same composition and renderer instead of maintaining separate frame/header/card/background implementations.

This epic is **Planned**. Its implementation cards are **Not started**. This planning pass inspected source, existing Notion work and the current Figma ComponentCustomizer reference. It did not implement the builder, run application tests, create the new Figma design or publish anything.

## What exists and what is missing

| Area | Verified source | Required change |
| --- | --- | --- |
| Shared composition | SectionFrame, Section/SectionContentFrame, SectionHeader, SectionItemCard, SectionGrid/Carousel/Accordion/Tabs already exist. | Consolidate and extend their contracts; avoid duplicate primitives. |
| Heading | Completed SectionHeading supports seven variants, levels, eyebrow, description, actions and stat. | Reuse inside SectionHeader when present; keep all capabilities. |
| Background | Full Background has ten independent choice axes plus custom layers; SectionFrame only exposes none/glow. | SectionBackground must retain the full base contract in JSON, controls and rendering. |
| Card | Canonical Card has multiple surface/appearance/content/effect axes; SectionItemCard narrows them. | SectionCard/SectionItem must preserve the complete base capabilities and slot/action semantics. |
| Current customizer | ComponentCustomizer is a props playground; the Figma reference has wide and compact compositions. | Add document/registry, selection, nested slots, history, persistence and editor states. |
| Saved documents | PageForge v1 validation/SQL and a separate portfolio section model already exist. | Coordinate reader-first compatibility through every save/render boundary. |
| Existing catalogue work | SEC-CC and fifteen category tickets already own library implementation and mappings. | Use those records for full conversion; do not create duplicate family migration cards. |

Sources pinned for this plan: [main a33ccfe](https://github.com/yusufyilmz/devhub-showcase/commit/a33ccfe5437571806ff13a9ce8904a226191031d); [PR #233](https://github.com/yusufyilmz/devhub-showcase/pull/233), open draft at [head d940422](https://github.com/yusufyilmz/devhub-showcase/commit/d940422f0ab7485ef046df422ce9f1a57ee58cb9). Its 821 changed files include renames, stories, styles and support work. The catalogue has **15 categories, 79 families and 142 mapped masters**; these counts do not mean 142 distinct authorable section types. Full migration evidence remains outstanding.

## Scope and ownership

| Layer | Owns |
| --- | --- |
| Page / group / slot / placement | Section order, available width, page containment, outer spacing, sticky behavior and reading order. Existing PFG-108/111 remain owners. |
| Section document / registry | Stable IDs, typed content/slots, section-local layout, presentation, supported variants, versioning and authoring metadata. |
| SectionFrame | Semantic container, inner spacing, header/content/footer arrangement and background layering within the allocated page slot. |
| SectionHeader | Arrangement of the completed SectionHeading and supported header actions/metadata. Header is optional. |
| SectionBackground | Full existing Background visual axes and layer settings; any authored media uses a separate approved-media contract. |
| SectionCard / SectionItem | Complete Card presentation/content modes plus item identity, slots and section semantics. |
| Shared layouts | Existing grid, carousel, accordion and tabs; reuse stack/split utilities before adding wrappers. |
| App adapters | Product data, authorization, actions and transactions. They never become arbitrary serialized functions or private public-page data. |

Create a new wrapper only when it adds real section semantics. A SectionFooter/Actions or SectionContent/Media abstraction is useful if the actual families need a shared contract; an alias for every UI component is unnecessary. The first registry supports bounded composition with named slots and validated content. An unrestricted HTML/CSS/programming canvas is outside this epic.

## Requirements

| ID | Requirement |
| --- | --- |
| SB-R01 | Extend the existing versioned document/registry; use one shared serializable contract through schema, renderer and controls. |
| SB-R02 | Compose registered blocks and named slots with stable nested IDs and explicit supported child/layout rules. |
| SB-R03 | Reuse canonical shared exports/types/tokens; define property ownership, inheritance and reset without duplicate systems. |
| SB-R04 | SectionHeader composes the completed SectionHeading; optional headers do not force empty markup. |
| SB-R05 | SectionBackground preserves every Background axis, value, nested setting, default and supported combination. |
| SB-R06 | SectionCard preserves every Card surface/appearance/content/effect capability and runtime slot semantics through typed adapters. |
| SB-R07 | Collections and interactive layouts preserve content/identity, reading order, keyboard access and separate preview state. |
| SB-R08 | Builder, saved preview and eligible public output consume the same registered document/rendering contract. |
| SB-R09 | Shared atomic edits, revision guards, retries, save/reload, undo/redo and recoverable errors protect authored work. |
| SB-R10 | Native Figma and the converted editor follow Editors/Customizers, exposing complete controls with usable desktop/mobile states. |
| SB-R11 | Old PageForge/portfolio documents, releases, assets, references, consumers and product boundaries remain compatible. |
| SB-R12 | Every in-scope PR #233 family/component/variant is accounted for and converted through its existing SEC-CC owner; evidence determines completion. |

## Work and order

| Stage | Finish line |
| --- | --- |
| 1 — Shared foundation | PFG-129–135: JSON/registry, reusable composition, complete Background/Card parity, renderer/compatibility and shared edits. |
| 2 — Editor and design | PFG-136/137: native Figma plus conversion of the current builder flow. Design can proceed alongside foundation contracts; approved design precedes the changed editor surface. |
| 3 — Representative proof | PFG-138: Services, Gallery and FAQ complete the actual author/edit/save/reload/preview journey. |
| 4 — Complete conversion | SEC-CC-00–14 execute the category migrations, PFG-139 consolidates Mezatonline consumers, and PFG-140 reconciles every required row and hands off to Page Builder. |

The requested first priority is the Section Builder foundation. Keep that implementation bounded enough to prove real use before converting the full catalogue. The full conversion is still required to close this epic; it is not silently treated as a universal precondition for every earlier pilot or unrelated app release.

| Task | Deliverable | Prerequisites |
| --- | --- | --- |
| [PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed) | Define the versioned section composition contract and registry | Start here |
| [PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b) | Extend SectionFrame and compose SectionHeader with SectionHeading | PFG-129 |
| [PFG-131 · Add SectionBackground with full Background variant and layer parity](https://app.notion.com/p/43131f7bdb5681dba82ef70ae57a9dbf) | Add SectionBackground with full Background variant and layer parity | PFG-129, PFG-130 |
| [PFG-132 · Preserve the complete Card contract in SectionCard and SectionItem](https://app.notion.com/p/43131f7bdb568169a680fd2b16901135) | Preserve the complete Card contract in SectionCard and SectionItem | PFG-129, PFG-130 |
| [PFG-133 · Compose keyed section layouts and accessible collection components](https://app.notion.com/p/43131f7bdb56813b8ca4c7200086d870) | Compose keyed section layouts and accessible collection components | PFG-129, PFG-130, PFG-132 |
| [PFG-134 · Render composed section documents with compatible readers and persistence validation](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995) | Render composed section documents with compatible readers and persistence validation | PFG-129, PFG-130, PFG-131, PFG-132, PFG-133 |
| [PFG-135 · Apply section edits through shared revisions, persistence and undo history](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c) | Apply section edits through shared revisions, persistence and undo history | PFG-129, PFG-134 |
| [PFG-136 · Design the Section Builder in Figma using Editors and Customizers](https://app.notion.com/p/43131f7bdb5681a9892fd1156852de4f) | Design the Section Builder in Figma using Editors and Customizers | PFG-129 |
| [PFG-137 · Convert the component builder flow into a document-driven Section Builder](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5) | Convert the component builder flow into a document-driven Section Builder | PFG-133, PFG-134, PFG-135, PFG-136 |
| [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead) | Prove end-to-end section authoring with Services, Gallery and FAQ | PFG-137 |
| [PFG-139 · Consolidate Mezatonline section consumers onto the shared composition](https://app.notion.com/p/43131f7bdb56810a9fe2c5f1d91b681a) | Consolidate Mezatonline section consumers onto the shared composition | PFG-138 |
| [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Complete the PR #233 section migration and verify the Page Builder handoff | PFG-138, PFG-139, SEC-CC-00, SEC-CC-01, SEC-CC-02, SEC-CC-03 + category outcomes |

## Reuse existing work without dependency cycles

- [PFG-108 · Define the versioned page model for groups, slots and placements](https://app.notion.com/p/43031f7bdb5681918c44e8d134e28871) remains the page model. It consumes the section contract; the section core does not wait for the page group editor.
- [PFG-110 · Make group and slot edits atomic, retryable and undoable](https://app.notion.com/p/43031f7bdb5681cd9b56d4707997bd67) shares revision/idempotency/history with PFG-135; its advanced group operations remain its own scope.
- [PFG-122 · Expose supported custom-section blocks in the generic page editor](https://app.notion.com/p/43031f7bdb5681de9167cdc0e36b90f2) embeds the new builder and keeps its original heading/rich-text/image/button acceptance. Its page dependencies stay on that integration task.
- [PFG-123 · Save personal section and group presets and duplicate an editable page](https://app.notion.com/p/43031f7bdb568126a737e96d9841096f) owns personal presets and independent copies. Use the same serialization and nested ID remapping; do not create another preset service.
- [PFG-118 · Generate typed page creation and page revision proposals with AI](https://app.notion.com/p/43031f7bdb56810498a1e0e891f3ddab) and [PFG-119 · Review, apply and undo an AI layout proposal in the editor](https://app.notion.com/p/43031f7bdb5681889617d8b066030c94) later consume the schema and operations. Manual section authoring has no AI prerequisite.
- [PFG-120 · Deliver approved video backgrounds, GIF conversion and poster assets](https://app.notion.com/p/43031f7bdb56816da5b4ec4c899884b8) and [PFG-121 · Author accessible motion backgrounds on pages and groups](https://app.notion.com/p/43031f7bdb5681f2ab83f05dabdd6a3c) retain their approved media/motion ownership. Background.image means built-in artwork, not an uploaded image/video.
- The Services/Gallery/FAQ pilot slices contribute to SEC-CC-01/04/07; PFG-138 does not depend on completion of those whole categories. Broad migration follows the proof.

## Complete section catalogue conversion

Use the existing category cards below. Their original scope, statuses and Code Connect evidence remain intact. Each gets the shared Section Builder migration contract and a link to the complete register.

| Existing category owner | Families | Mapped masters | Family scope |
| --- | --- | --- | --- |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | 5 | 8 | Heading, Rich Text, Accordion Section, Tabbed Section, Custom Content |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | 3 | 9 | Services, Features, Pricing & Plans |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | 5 | 10 | Hero, About, Profile, Team, Summary |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | 9 | 23 | Projects, Case Study, Experience, Education, Skills & Expertise, Languages, Downloads, Timeline, Project facts · Case study |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | 8 | 15 | Showcase, Gallery, Video, Social Feed, Posts Grid, Article Content, Article intro · Reading layout, Blog Post |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | 6 | 10 | Contact Information, Contact Form, CTA, Newsletter, Social Links, Announcement |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | 2 | 4 | Programs, Research & Teaching |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | 5 | 9 | FAQ, How To, Quickstart, Legal Text, Table of Contents |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | 7 | 13 | Dashboard Summary, Calendar, Task Planner, Board Collection, Kanban Board, Reminders, Notifications |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | 7 | 12 | Product Grid, Product Detail, Collection Grid, Menu, Property Listings, Cart & Checkout, Order Summary |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | 4 | 6 | Event Listings, Event Schedule, Booking Link, Event Detail |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | 6 | 7 | Testimonials, Reviews, Referrals, Clients, Credentials & Recognition, Stats |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | 5 | 7 | Fitness Metrics, Fitness Agenda, Fitness Week, Workout, Meal |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | 4 | 6 | Job Listings, Job Tracker, Role overview, Job Detail |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | 3 | 3 | Assistant Conversation, Chat Welcome, AI Prompt Starter |

Each family needs source/ref/export, definition/layout/variant, approved Figma reference where applicable, schema/control/renderer mapping, fixture, relevant app consumer, publication eligibility and actual verification evidence. Native support rows/cards are not automatically standalone authorable sections. Unapproved additions, mismatched designs and app-only interactions are explicit rows; they cannot disappear from the report.

## Definition of done

- [ ] Full Card and Background capability parity, including nested settings, is evidenced across the component API, JSON, controls and renderer.
- [ ] Shared Frame/Header/Heading and registered layout parts work for the three representative sections through save/reload and applicable preview/public output.
- [ ] The native Figma design and real editor behavior have separate recorded evidence at relevant sizes/themes/states.
- [ ] Compatible readers, validation, asset traversal, immutable releases and consumers have meaningful regression evidence.
- [ ] All required PR #233 family/component/variant rows and Mezatonline helper outcomes are complete; unresolved required rows keep the epic open unless Yusuf explicitly changes scope.
- [ ] Existing page integration/preset/AI tasks reference the same contracts; no competing schemas, histories, preset stores or component libraries were introduced.

Record environment, commit, actors, steps, expected/actual results and evidence links. Use Not run/Not verified for unexecuted checks. Code Connect publication, deployment and production changes require their existing explicit execution authorization; they are not implied by creating this epic.

## Design and implementation references

- [Editors & Customizers index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=860-16836).
- [Current ComponentCustomizer wide/compact reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-12322): metadata and one current rendered overview inspected; new Section Builder design remains queued.
- [packages/ui/src/sections/section/index.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/index.ts), [packages/ui_old/src/typography/section-heading/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/typography/section-heading/types.ts).
- [packages/ui_old/src/layout/background/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/types.ts), [packages/ui/src/cards/card/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/types.ts).
- [packages/ui_old/src/customizers/component-customizer/ComponentCustomizer.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/customizers/component-customizer/ComponentCustomizer.tsx).
- [packages/types/src/page/pageforge/schema.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/types/src/page/pageforge/schema.ts) and [packages/lib/src/services/pageforge/page-edits.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/lib/src/services/pageforge/page-edits.ts).
- [docs/reference/section-layout-inventory.md](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/docs/reference/section-layout-inventory.md) and [docs/reference/pageforge-section-migration.md](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/docs/reference/pageforge-section-migration.md).

## Source coverage beyond catalogue masters

The full conversion also accounts for **232 surviving changed implementation TSX files (226 family + six support), eight removed implementation paths and the additional BlogPage mapping**. Category owners cover all family helpers/editors; PFG-140 reconciles shared consumers, exports and retired paths. The detailed source checklist prevents the 142-master design register from hiding implementation work. Retained-with-evidence is valid for unchanged support code, but does not waive requested family/variant conversion.

## Component capability contract and proposed JSON shape

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Implementation owners: [PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-131 · Add SectionBackground with full Background variant and layer parity](https://app.notion.com/p/43131f7bdb5681dba82ef70ae57a9dbf), [PFG-132 · Preserve the complete Card contract in SectionCard and SectionItem](https://app.notion.com/p/43131f7bdb568169a680fd2b16901135).

## Preservation rule

**SectionBackground retains the complete Background contract; SectionCard retains the complete Card contract.** Keep independent axes independent. Presets may set several values as a shortcut, but must expand to the full editable configuration and round-trip every authored value. Do not replace these components with a small Section-specific variant list.

This appendix is a source inventory at [main a33ccfe](https://github.com/yusufyilmz/devhub-showcase/commit/a33ccfe5437571806ff13a9ce8904a226191031d), not a claim that the adapters are implemented. Refresh it when base APIs change. Canonical runtime types remain authoritative; shared serializable metadata must live below UI and be consumed by validation, controls and adapters without a types→React UI dependency.

## Background: exact independent axes

| Axis | Choices | Values |
| --- | --- | --- |
| `variant` | 12 | `accent`, `card`, `default`, `destructive`, `info`, `muted`, `popover`, `primary`, `secondary`, `success`, `transparent`, `warning` |
| `gradient preset` | 14 | `accent`, `cosmic`, `earth`, `fire`, `forest`, `ice`, `none`, `ocean`, `platform`, `primary`, `rainbow`, `secondary`, `sky`, `sunset` |
| `effect` | 8 | `aurora`, `mesh`, `orbs`, `grid`, `spotlight`, `waves`, `grain`, `milky-way` |
| `image (built-in artwork)` | 6 | `topo`, `constellation`, `triangles`, `circuit`, `rings`, `blobs` |
| `pattern` | 7 | `diagonal`, `dots`, `grid`, `noise`, `none`, `stripes`, `waves` |
| `overlay` | 7 | `accent`, `gradient`, `medium`, `none`, `primary`, `strong`, `subtle` |
| `animation` | 8 | `bounce`, `float`, `glow`, `none`, `ping`, `pulse`, `spin`, `wiggle` |
| `blur` | 7 | `2xl`, `3xl`, `lg`, `md`, `none`, `sm`, `xl` |
| `radius` | 7 | `2xl`, `full`, `lg`, `md`, `none`, `sm`, `xl` |
| `shadow` | 8 | `2xl`, `inner`, `lg`, `md`, `none`, `sm`, `xl`, `xs` |

These are ten axes, **not one set of mutually exclusive background presets**. The full Cartesian product is neither the test denominator nor necessarily a useful visual combination. Cover every option, validate actual constraints and test the combinations most likely to expose layering or precedence bugs.

### Structured layer options

| Property | Existing fields |
| --- | --- |
| `gradient` object | `type`: radial/linear; `display`, `opacity`, `angle`, `colorStart`, `colorEnd`, `height`, `width`, `x`, `y` |
| `dots` | `display`, `opacity`, `color`, `radius`, `size` |
| `grid` | `display`, `opacity`, `color`, `height`, `thickness`, `width` |
| `lines` | `display`, `opacity`, `color`, `angle`, `size`, `thickness` |
| `mask` | `cursor`, `radius`, `x`, `y` |

Lengths are `number` or `string` in the base API, opacity/angle are numbers, colors are strings, and flags are booleans. Preserve documented unit/default semantics and validate supported serialized values. Do not convert a valid authored gradient object into an approximate preset. Preserve omitted/default/null distinctions where the base contract supports them.

Public exports include Background/BackgroundProps and AnimatedBackground, CardBackground, GlowBackground, GradientBackground, PatternBackground and PrimaryBackground. They are convenience compositions over the canonical component. SectionBackground should reuse that implementation rather than recreate each effect. BackgroundLayers is an implementation detail, not a separate public media API.

**Media distinction:** `image` chooses `topo`, `constellation`, `triangles`, `circuit`, `rings` or `blobs`. BackgroundLayers renders gradient/grid/lines/dots/mask; it does not implement uploaded-image/video fields. Existing portfolio video/GIF options and PFG-120/121 require a separate typed approved-media adapter. Preserving Background does not depend on inventing a new video pipeline.

### Background acceptance matrix

For every axis value and every structured setting record: base API → section adapter → JSON validator/default → inspector control → renderer → fixture/round-trip evidence. No unaccounted row is acceptable. Use representative combined configurations such as custom gradient + grid + mask and a named effect + overlay + radius. Check foreground readability, reduced motion, static preview, clipping, focus and pointer handling independently.

Sources: [packages/ui_old/src/layout/background/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/types.ts), [packages/ui/src/layout/background/styles.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/styles.ts), [packages/ui/src/layout/background/Background.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/Background.tsx), [packages/ui_old/src/layout/background/BackgroundLayers.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/BackgroundLayers.tsx), [packages/ui/src/layout/background/index.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/index.ts).

## Card: complete capability dimensions

| Dimension | Existing choices/settings |
| --- | --- |
| Surface `variant` | default, elevated, ghost, glass, gradient, outline, subtle |
| `appearance` | default, header, muted, none, subtle |
| Content mode | children, content, overlay, project, reveal, text, tools |
| `layout` | plain, stack |
| `surface` | portfolio, semantic |
| `interaction` | lift, static |
| `pattern` | dots, grid |
| `backdrop` | accent; existing withBackdrop convenience retained |
| `contentOptions.layout` | overlay, split, stacked |
| `contentOptions.variant` | default, gradient, minimal, solid |
| `contentOptions.size` | lg, md, sm, xl |
| `contentOptions.overlay` | gradient, heavy, light, medium, none |
| Effect/behavior flags | allowOverflow, animated, asChild, fadeIn, float, fullWidth, pulse, withBackdrop, withGlow, withHover, withTilt |
| Numeric settings | fadeInDelay, hoverScale, hoverTranslateY, transitionDuration |
| `spotlight` | boolean or color/radius object |
| `accent` | boolean or colors/gradient/height/position/size object; position bottom/left/right/top |
| Slot/runtime integration | children, reveal.heading, hoverCard trigger/content/contentProps, action callbacks, inherited div props |

Preserve complete nested shapes: reveal title/brief/heading/id/language/defaultExpanded/labels/pinOnDetailsClick/showToggleLabel; textReveal text/revealText; hoverOverlay image/hoverImage/title/description; tools title/description; contentOptions title/description/author/backgroundColor/backgroundImage/metadata and click binding; project title/description/images/avatars/projectHref/caseStudyHref; HoverCard inherited Root/Content props and slots. Retain typed runtime compatibility while providing serializable content/action adapters.

Current Card mode resolution is reveal → text → overlay → tools → project → content → children. Existing callers retain this behavior. The authoring model should make active content mode explicit and reject contradictory new configurations, preserving recoverable content rather than silently dropping it. Card’s own variant/appearance/content precedence must be reused, not reimplemented differently in SectionCard.

The direct Card type expansion and explicit nested options were inspected. Transitive third-party HoverCard Root/Content types were not independently exhaustively audited; implementation must retain their inherited type surface and verify the properties it exposes. This limitation does not justify removing hover-card capability.

Sources: [packages/ui/src/cards/card/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/types.ts), [packages/ui_old/src/cards/card/features.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/features.ts), [packages/ui/src/cards/card/styles.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/styles.ts), [packages/ui/src/cards/card/Card.stories.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/Card.stories.tsx), [packages/ui_old/src/sections/section/SectionItemCard.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/SectionItemCard.tsx).

## SectionHeading and serialization

Preserve the existing variants `standard`, `display-sm`, `display`, `display-lg`, `theme-accent`, `library`, `library-stat`; levels 1/2/3; standalone/responsive layout; id, eyebrow, title, description, accent, actions and stat. SectionHeader arranges this complete component. Headerless sections omit it.

Functions and React elements cannot be embedded directly in JSON. Use registered node slots, approved asset references and validated action/binding descriptors; resolve them at the app adapter. This is a serialization boundary, not permission to remove visual variants. Raw class strings, styles and arbitrary attributes need a declared serialization policy; semantic token controls should remain the normal user-facing surface.

## Proposed document shape — contract task, not a shipped schema

The concrete envelope/version belongs to PFG-129 and must extend current PageForge types. This illustration shows ownership only; names such as `content`, `slots` and the next version number are proposals, not current accepted database fields. Existing v1 documents keep their compatible readers.

```json
{
  "schemaVersion": 2,
  "id": "section_services_1",
  "kind": "composed",
  "definitionId": "services",
  "definitionVersion": 1,
  "frame": { "padding": "lg", "contentAlign": "start" },
  "background": {
    "variant": "card",
    "effect": "aurora",
    "gradient": { "type": "radial", "colorStart": "var(--primary)", "opacity": 0.2 },
    "grid": { "display": true, "opacity": 0.1 },
    "radius": "xl"
  },
  "header": {
    "heading": {
      "id": "heading_services_1",
      "title": "Services",
      "level": 2,
      "variant": "display-sm"
    }
  },
  "content": {
    "id": "grid_services_1",
    "kind": "grid",
    "props": { "layout": "responsive" },
    "slots": {
      "items": [
        {
          "id": "item_services_1",
          "kind": "card",
          "props": {
            "variant": "glass",
            "mode": "tools",
            "tools": { "title": "Product engineering" }
          }
        }
      ]
    }
  }
}
```

The owning page supplies placement/available width separately. Example IDs are fixtures, not a recommended ID generator. Persisted versions and bounds must be finalized against the actual existing schema and compatible readers before this shape is emitted.

## Layer semantics that must survive

A gradient preset and custom gradient object are alternatives for the same property. Provided layer objects render unless display is false. Numeric gradient dimensions/positions and mask lengths become percentages; numeric dots/grid/lines lengths become pixels. String lengths retain supported CSS units. The mask applies to BackgroundLayers only and needs actual layers. The current effect API selects a named effect; it does not define separate per-effect configuration objects. Preserve these semantics in controls and serialization.

## Detailed implementation tasks

## PFG-129 · Define the versioned section composition contract and registry

[Open task](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R01, SB-R02, SB-R03, SB-R11. Status: **Not started**.

## Objective

Define one bounded, versioned section document that can compose registered section parts and be consumed by the editor, renderer, templates and later AI.

## Current evidence

Current main has PageForge schemaVersion 1 with five section kinds, a separate portfolio CustomSection model, existing section registries, and strict save/database validation. PR #233 is an open draft and supplies a catalogue, not proof of an authoring contract.

## Scope

- Reconcile the pinned source/variant manifest with current main and the eventual PR #233 landing ref. Extend the existing types-owned document envelope; do not introduce a competing page document or import React UI into the types package.
- Define stable section/node/item IDs, registered node kinds, named slots, supported child rules, family/layout IDs, versioned definitions, token-backed presentation, asset references and typed action descriptors. Use a single canonical authored value for each field.
- Specify page/group/placement ownership versus section-internal layout and the effective-value/reset cascade. Section full width means its allocated slot; page edge-to-edge and sticky placement stay with PFG-108/111.
- Use shared serializable metadata below UI to drive validation, defaults, inspector controls, renderer adapters and variant coverage. Preserve all Card/Background axes and completed SectionHeading options.
- Define serialization for React slots and app actions using registered nodes/bindings. Functions, React elements, arbitrary scripts and credentials are runtime concerns. Record null, omitted/default and explicit reset semantics without silently normalizing away user choices.

## Dependencies and boundaries

No new Section Builder prerequisite. Refresh the pinned source and read root/scoped repository instructions before implementation.

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] A schema and registry decision record maps every common field and node to its owner, source type, validation, control and renderer; it covers the full Background and Card manifest.
- [ ] Representative JSON composes an optional header, item collection, cards and background; no duplicated content tree or duplicated page placement settings exist.
- [ ] Valid definitions round-trip without losing authored values; unknown versions/kinds, invalid children, duplicate IDs and invalid internal references produce actionable errors before writes.
- [ ] Bounded nesting/item limits and explicit incompatible-layout behavior are documented. Adding a base variant cannot leave the schema/control coverage silently stale.
- [ ] Reader/writer rollout and legacy portfolio/PageForge adapters are assigned to PFG-134; page composition and personal preset ownership remain in PFG-108/123.

## How to test

Validate a real registered definition and every enumerated presentation option; serialize/parse and compare values and identities. Exercise unknown variants, duplicate IDs, invalid child placement and incompatible modes. Confirm dependency direction with the actual package graph. Record commands and fixtures when implemented; Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/types/src/page/pageforge/schema.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/types/src/page/pageforge/schema.ts)
- [packages/types/src/page/pageforge/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/types/src/page/pageforge/types.ts)
- [packages/ui_old/src/sections/section/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/types.ts)
- [packages/ui_old/src/layout/background/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/types.ts)
- [packages/ui/src/cards/card/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/types.ts)

Full capability inventory: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

## PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading

[Open task](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R03, SB-R04. Status: **Not started**.

## Objective

Make one reusable section container and header composition usable by all eligible section families without rewriting the completed SectionHeading.

## Current evidence

Shared SectionFrame/SectionContentFrame/SectionHeader already exist. SectionHeader currently has a separate header contract; SectionHeading is complete and supports eyebrow, title, description, actions, stat and seven visual variants.

## Scope

- Extend the canonical shared frame with named background/header/content/footer slots, token spacing, alignment and bounded content sizing. Reconcile Section/SectionContentFrame instead of creating parallel containers.
- Compose SectionHeading inside SectionHeader when a header is present. Retain SectionHeading level, layout, all variants, actions/stat and IDs. Headerless sections must not render an empty heading container.
- Preserve legitimate existing icon/badge/collapse callers through an explicit adapter or compatible API; separate presentation from app behavior.
- Define background layering, content stacking, focus visibility and clipping so carousels, focus rings, overlays and sticky descendants are not broken by decorative layers.

## Dependencies and boundaries

[PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] A headed and headerless section use the same frame; each of the seven existing SectionHeading variants remains selectable and renders through SectionHeading.
- [ ] The header has correct heading semantics and accessible section labelling; moving/duplicating a section keeps valid unique heading references.
- [ ] The same section fits a narrow slot on a desktop page and a mobile viewport without overriding the owning page layout.
- [ ] Existing shared consumers retain their authored spacing, optional metadata and behavior through documented migration; shared theme tokens remain the style source.

## How to test

Exercise headed/headerless, long/localized copy, all Heading variants, actions/stat and existing collapse callers in the relevant stories. Check narrow slot, desktop and phone layouts plus keyboard focus. Compare light/dark and an alternate theme. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/ui_old/src/sections/section/section-frame.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/section-frame.tsx)
- [packages/ui_old/src/sections/section/section-content-frame.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/section-content-frame.tsx)
- [packages/ui_old/src/sections/section/SectionHeader.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/SectionHeader.tsx)
- [packages/ui_old/src/typography/section-heading/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/typography/section-heading/types.ts)

## PFG-131 · Add SectionBackground with full Background variant and layer parity

[Open task](https://app.notion.com/p/43131f7bdb5681dba82ef70ae57a9dbf)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R03, SB-R05. Status: **Not started**.

## Objective

Compose the existing Background component as SectionBackground while retaining its complete independent variant axes and custom layer settings.

## Current evidence

Background already offers 12 surface variants, 14 gradient presets or a custom gradient object, 8 effects, 6 built-in artworks, 7 patterns, 7 overlays, 8 animations, 7 blur values, 7 radii and 8 shadows. Current SectionFrame.backgroundEffect only exposes none/glow.

## Scope

- Use Background and its shared types/metadata directly; do not copy its visual implementation or replace its capabilities with a small section preset union.
- Expose all independent axes and nested gradient, dots, grid, lines and mask settings from the parity reference. Presets are optional shortcuts to a full editable configuration.
- Retain existing defaults, optional/null semantics, supported combinations and precedence. Show validation for unsupported combinations; do not silently reset an unrelated axis when switching another.
- Use one shared configuration through SectionBackground, JSON, controls, previews and saved rendering. Keep content readable, decorative layers noninteractive and reduced-motion behavior effective.
- Treat Background.image as one of six named artworks, not an uploaded URL. If authored media is present, use a separately typed approved media layer and the existing PFG-120/121 scope; do not invent video support in BackgroundLayers.

## Dependencies and boundaries

[PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] Every value in every Background axis and each nested layer setting has an explicit supported wrapper/schema/control/render mapping. There is no narrowed SectionBackground enum.
- [ ] Changing any Background axis preserves other applicable authored settings in adapter/schema fixtures and serialized round-trips. The actual editor save/reload and export/import journey is verified in PFG-138.
- [ ] Custom gradient dimensions, position, angle, colors, opacity, display and type work alongside dots/grid/lines/mask settings according to the base component contract.
- [ ] Variant coverage is checked against the shared canonical metadata; tests cover each option and risky combinations without an unnecessary Cartesian-product screenshot suite.
- [ ] Static/reduced-motion fallback, focus, clipping and foreground contrast remain usable; preview changes do not silently rewrite author choices.

## How to test

Use adapter/schema fixtures to exercise every independent option and compare effective values after serialization. Include custom gradient plus grid/dots/mask, named artwork, an animated effect with reduced motion, and a narrow container. Verify defaults, reset and control metadata here; PFG-137/138 own the actual persisted interface journey. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/ui/src/layout/background/Background.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/Background.tsx)
- [packages/ui_old/src/layout/background/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/types.ts)
- [packages/ui/src/layout/background/styles.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/styles.ts)
- [packages/ui_old/src/layout/background/BackgroundLayers.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/BackgroundLayers.tsx)
- [packages/ui/src/layout/background/index.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/layout/background/index.ts)

Full capability inventory: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

## PFG-132 · Preserve the complete Card contract in SectionCard and SectionItem

[Open task](https://app.notion.com/p/43131f7bdb568169a680fd2b16901135)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R03, SB-R06. Status: **Not started**.

## Objective

Replace the narrowing section-card switch with a shared adapter that keeps all Card visual capabilities and adds only section item semantics.

## Current evidence

SectionItemCard currently selects seven wrapper types and forces some appearance/variant defaults. Canonical Card has seven surface variants, five appearances, seven content modes and additional layout, interaction, surface, effect and slot options.

## Scope

- Extend/consolidate SectionItemCard into the SectionCard contract; use Card and its public types rather than a second card implementation. SectionItem adds stable item identity, named slots and item semantics only where useful.
- Preserve default/elevated/ghost/glass/gradient/outline/subtle, all five appearances, children/content/overlay/project/reveal/text/tools modes, contentOptions variants/layout/size/overlays, hoverCard and supported decorative/interaction flags.
- Represent mode-specific props with discriminated JSON and preserve the runtime Card precedence for existing callers. Surface conflicting authored modes explicitly rather than hiding or discarding data.
- Map ReactNode/trigger/heading/content slots to typed registered nodes and event callbacks to validated runtime action bindings. Retain inherited runtime props by type; JSON is not arbitrary React serialization.
- Keep nested links/buttons valid and preserve focus, tap, keyboard expansion and reduced-motion behavior.

## Dependencies and boundaries

[PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] Each base Card capability in the parity manifest has a wrapper/schema/control/render mapping or an explicit runtime-only adapter; all visual variants and content modes are authorable.
- [ ] The adapter does not force default appearance/variant when a caller or document selected a different supported value.
- [ ] A content card, reveal card, project card and hover preview preserve authored content and action behavior in shared adapter/slot/binding fixtures. PFG-138 verifies the actual persisted editor journey.
- [ ] Existing SectionItemCard consumers remain compatible through migration; duplicate items receive fresh nested IDs while move/reorder retains identity.
- [ ] Invalid mode combinations never silently drop content; keyboard/touch use can reach the same meaningful content as hover.

## How to test

Exercise all surface/appearance values and all seven content modes, plus contentOptions dimensions and representative composed effects. Serialize/parse slot and action fixtures; verify control metadata here and real saved editor behavior in PFG-138. Check nested interactive semantics, focus, mobile reveal and reduced motion. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/ui_old/src/sections/section/SectionItemCard.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/SectionItemCard.tsx)
- [packages/ui/src/cards/card/types.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/types.ts)
- [packages/ui_old/src/cards/card/features.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/features.ts)
- [packages/ui/src/cards/card/Card.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/Card.tsx)
- [packages/ui/src/cards/card/Card.stories.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/cards/card/Card.stories.tsx)

Full capability inventory: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

## PFG-133 · Compose keyed section layouts and accessible collection components

[Open task](https://app.notion.com/p/43131f7bdb56813b8ca4c7200086d870)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R02, SB-R07. Status: **Not started**.

## Objective

Allow section documents to compose existing layout and content parts with stable keyed items and predictable interactive behavior.

## Current evidence

SectionGrid, SectionCarousel, SectionAccordion and SectionTabs already exist. The section catalogue has many family layouts; the builder needs typed composition and editing around them, not replacement widgets.

## Scope

- Register stack/grid/split layouts using the nearest existing shared layout utilities and expose only useful shared composition APIs. Reuse existing section carousel, accordion and tabs.
- Register typed heading, rich text, image/media, actions and card/item slots. Keep domain sections as supported adapters when their behavior requires an app owner.
- Support add/reorder/duplicate/remove and compatible layout changes without losing fields. Preserve content for a reversible incompatible change, or require an explicit conversion review.
- Separate authoring selection from preview interaction; opening an accordion, changing carousel slide or tab in preview must not modify the authored document.
- Provide keyboard reorder and meaningful focus/reading order, empty states and long-content behavior.

## Dependencies and boundaries

[PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b), [PFG-132 · Preserve the complete Card contract in SectionCard and SectionItem](https://app.notion.com/p/43131f7bdb568169a680fd2b16901135)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] One keyed item collection can render in each compatible registered layout while retaining content and IDs.
- [ ] Carousel/accordion/tabs preserve their established controls, semantic roles, labels and keyboard behavior.
- [ ] A section may omit its header, use header actions or append footer actions without bespoke family markup for common structure.
- [ ] Unsupported nesting and destructive conversion are explained before application; missing data is not replaced with fictional sample content.
- [ ] Layouts respect allocated container width and the common frame cascade rather than adding a second page-grid model.

## How to test

Author collections with zero, one and several items; change compatible layouts, reorder with keyboard, duplicate and delete selected items. Exercise carousel, tabs and accordion in preview versus edit mode, with long text and narrow slots. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/ui_old/src/sections/section/SectionGrid.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/SectionGrid.tsx)
- [packages/ui_old/src/sections/section/SectionCarousel.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/SectionCarousel.tsx)
- [packages/ui_old/src/sections/section/SectionAccordion.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/SectionAccordion.tsx)
- [packages/ui_old/src/sections/section/SectionTabs.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/SectionTabs.tsx)
- [packages/ui_old/src/editors/index.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/editors/index.ts)

## PFG-134 · Render composed section documents with compatible readers and persistence validation

[Open task](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R01, SB-R08, SB-R11. Status: **Not started**.

## Objective

Render the same validated section document in the builder, saved preview and applicable publication paths, with a reader-first upgrade of existing storage contracts.

## Current evidence

Current PageForge validation and SQL constraints accept schemaVersion 1 and five kinds. Adding fields only in the editor would fail persistence. Portfolio section models and public rendering are separate consumers that need explicit adapters.

## Scope

- Implement the registered renderer and compatible readers without relying on editor-only state. Reuse page composition and existing portfolio renderer entry points through explicit adapters.
- Coordinate types/Zod, imports/templates, repositories, save/RPC validation, database document constraints, asset traversal and public release projection. Scope any migration to compatible readers before enabling new writers.
- Keep existing documents and immutable releases renderable; migrations are deterministic and preserve IDs/content. Do not rewrite releases or bulk production data as part of routine editor rollout.
- Collect nested assets and action references from card slots, content nodes and separately supported media. Enforce existing ownership/publication eligibility; decorative artwork IDs are not asset URLs.
- Handle unknown newer data with an actionable unsupported-version state and recoverable source; do not silently cast, omit or save a downgraded document.

## Dependencies and boundaries

[PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b), [PFG-131 · Add SectionBackground with full Background variant and layer parity](https://app.notion.com/p/43131f7bdb5681dba82ef70ae57a9dbf), [PFG-132 · Preserve the complete Card contract in SectionCard and SectionItem](https://app.notion.com/p/43131f7bdb568169a680fd2b16901135), [PFG-133 · Compose keyed section layouts and accessible collection components](https://app.notion.com/p/43131f7bdb56813b8ca4c7200086d870)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] Identical documents render equivalent content and presentation in builder, persisted preview and the applicable public renderer.
- [ ] Legacy PageForge v1, portfolio sections and old release fixtures still render after readers are upgraded.
- [ ] Valid new documents pass every relevant validation boundary; invalid/unknown documents fail before any partial save.
- [ ] Nested asset/action traversal and copied references are validated, and private app data remains outside public snapshots.
- [ ] Writer enablement, rollback/read compatibility and remaining production actions are documented separately from executed local checks.

## How to test

Run old/new document fixtures through schemas, save validation and renderers. Exercise an invalid nested value, unknown future version and missing/ineligible nested asset. Confirm previous release bytes and public output remain unchanged after draft edits. Run relevant database/RPC checks in the owning test environment. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/types/src/page/pageforge/schema.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/types/src/page/pageforge/schema.ts)
- [packages/lib/src/repositories/pageforge/drafts.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/lib/src/repositories/pageforge/drafts.ts)
- [packages/lib/src/services/pageforge/save-page.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/lib/src/services/pageforge/save-page.ts)
- [packages/ui_old/src/pageforge/page-composition/page-composition.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/pageforge/page-composition/page-composition.tsx)
- [apps/my-dev-studio/supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/my-dev-studio/supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql)

## PFG-135 · Apply section edits through shared revisions, persistence and undo history

[Open task](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R09, SB-R11. Status: **Not started**.

## Objective

Persist section edits safely using the existing page edit service and shared history protocol, ready for later embedding in Page Builder.

## Current evidence

PFG-005 and existing page-edits service already own atomic edits; PFG-110 extends page/group operations. Section Builder should extend that protocol rather than invent a second save/history store.

## Scope

- Add typed section-local operations for props, slots, items, layouts and registered content. Reuse expected revision, idempotency, ownership and atomic application.
- Group one user intent into one reversible history action. Moving keeps IDs; duplication remaps nested IDs and internal references. Coalesce only compatible text/slider gestures, not unrelated actions.
- Keep failed input recoverable, show stale-revision resolution and preserve the last confirmed draft. Prevent partial application and duplicate creates on retries.
- Keep zoom, device, editor selection and preview interaction state out of document revisions. Do not add independent personal preset persistence; PFG-123 owns that.
- Coordinate the common operation envelope with PFG-110 without making section core depend on completion of advanced group UI.

## Dependencies and boundaries

[PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-134 · Render composed section documents with compatible readers and persistence validation](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] A real owner-scoped draft can be edited, saved and reloaded through the existing service with no lost authored field.
- [ ] Retries apply once; stale revisions and unauthorized actors do not overwrite or expose draft content.
- [ ] Undo/redo restores content, styles, hierarchy and correct identities for supported commands.
- [ ] A failed multi-operation change leaves the prior document intact and retains a useful recovery path.
- [ ] The later Page Builder can embed these operations in its shared history rather than maintaining competing undo stacks.

## How to test

Exercise add/change/reorder/duplicate/remove, save/reload, retry, stale revision, failed atomic batch and a second owner. Undo/redo after layout and background changes; verify nested ID remapping and no revision for zoom/preview clicks. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/lib/src/services/pageforge/page-edits.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/lib/src/services/pageforge/page-edits.ts)
- [packages/lib/src/services/pageforge/save-page.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/lib/src/services/pageforge/save-page.ts)
- [packages/lib/src/repositories/pageforge/drafts.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/lib/src/repositories/pageforge/drafts.ts)
- [apps/my-dev-studio/views/pageforge/page-builder.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/my-dev-studio/views/pageforge/page-builder.tsx)

## PFG-136 · Design the Section Builder in Figma using Editors and Customizers

[Open task](https://app.notion.com/p/43131f7bdb5681a9892fd1156852de4f)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R10. Status: **Not started**.

## Objective

Design an editable, coherent Section Builder that extends the existing Editors and Customizers visual language and exposes the real section composition contract.

## Current evidence

Live Figma metadata and one rendered ComponentCustomizer overview were inspected on 9 December. The current master contains Wide 980 and Compact 320 arrangements with theme choice, live preview, props controls and generated code. No new Section Builder design is claimed.

## Scope

- Use the repository design-director workflow in design mode when implementation starts. Inspect current UI/Editors and UI/Customizers owners, dependencies and actual masters before editing.
- Design outline/insert, section canvas and contextual inspector with section/header/background/layout/item selection. Keep the canvas dominant; group Background settings by real axes and show advanced settings progressively without removing capabilities.
- Reuse shared fields, value controls, theme preview, native component instances, semantic variables, text styles and Auto Layout. Coordinate the Frame/Card/Background contracts with PFG-130/131/132.
- Include blank, selected/nested item, add/reorder, compatible/incompatible variant change, inherited/overridden/reset, unsaved/saving/saved/error/conflict, unavailable media and unsupported import states.
- Provide desktop and compact/mobile compositions with usable inspector access, long content and light/dark. Preview interaction is distinct from selecting an editable component; JSON/source remains an advanced utility.
- Preserve the existing ComponentCustomizer and shared master consumers while developing the replacement authoring surface. Do not rename or mutate unrelated customizer masters globally.

## Dependencies and boundaries

[PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] Native Section Builder screens and reusable authoring components have explicit ownership and links; editable text, instances, bindings and layout are verified.
- [ ] The whole Background range remains discoverable through grouped axes and advanced controls; full Card modes/options and completed SectionHeading are represented.
- [ ] A prototype or annotated flow demonstrates selection, insertion, a layout/background change, undo and save/conflict recovery.
- [ ] Desktop/compact, light/dark and long-content visual evidence is captured; static design and React behavior are reported separately.
- [ ] Existing approved source IDs, keys, consumer behavior and semantic theme system are preserved or explicitly migrated with scoped evidence.

## How to test

Inspect native node types, component properties, Auto Layout, semantic bindings and variant mapping. Render representative desktop/mobile states and compare with the current approved editor/customizer reference. Record played prototype versus saved links separately. No Figma mutation or new design verification has run yet.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [.agents/plans/figma-ui-folders/02.17-customizers.md](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/.agents/plans/figma-ui-folders/02.17-customizers.md)
- [.agents/skills/mydevstudio-design-director/SKILL.md](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/.agents/skills/mydevstudio-design-director/SKILL.md)
- [packages/ui_old/src/customizers/component-customizer/ComponentCustomizer.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/customizers/component-customizer/ComponentCustomizer.tsx)
- [packages/ui_old/src/editors/section-inspector/SectionInspector.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/editors/section-inspector/SectionInspector.tsx)

Live references: [Editors & Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=860-16836), [ComponentCustomizer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-12322). The new Section Builder design remains to be created.

## PFG-137 · Convert the component builder flow into a document-driven Section Builder

[Open task](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R02, SB-R09, SB-R10. Status: **Not started**.

## Objective

Deliver the Section Builder interface by reusing the useful component customizer/editor pieces and replacing ad hoc prop state with the typed section document.

## Current evidence

ComponentCustomizer currently uses a props playground, cloneElement and hardcoded select choices. Existing SectionInspector, options/source editors and page section editor are available for reuse. A rename is insufficient.

## Scope

- Build the approved outline/canvas/inspector flow with add, select, move, duplicate, delete and nested-slot editing from the registry.
- Use schema-driven controls with family-specific adapters where necessary, visible validation, effective/inherited values and reset. Do not hardcode a second catalogue of Background or Card choices.
- Integrate shared save/revision/history operations, save state, recoverable failures, deterministic selection/focus after removal, and accessible keyboard alternatives to drag.
- Make preview interactive only in preview mode; container/device width, zoom and theme inspection are ephemeral. Allow advanced source/export inspection without making JSON the normal user flow.
- Convert the intended builder entry point while preserving unrelated component playground stories/consumers until explicit migration. Reuse shared exports and keep app-only data/navigation in app adapters.

## Dependencies and boundaries

[PFG-133 · Compose keyed section layouts and accessible collection components](https://app.notion.com/p/43131f7bdb56813b8ca4c7200086d870), [PFG-134 · Render composed section documents with compatible readers and persistence validation](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995), [PFG-135 · Apply section edits through shared revisions, persistence and undo history](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c), [PFG-136 · Design the Section Builder in Figma using Editors and Customizers](https://app.notion.com/p/43131f7bdb5681a9892fd1156852de4f)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] An owner composes a section, edits its header/items/card/background/layout, saves and reloads the same document.
- [ ] Every supported Background axis and Card mode can be configured through typed controls; unknown values are visible errors rather than silent defaults.
- [ ] Keyboard users can insert/reorder/remove items and recover focus; preview interactions do not create edits.
- [ ] Undo/redo, validation, saving and conflict states follow the native design and shared persistence contract.
- [ ] The resulting reusable editor accepts a section document and host bindings, ready for PFG-122 page-editor integration without a second editor engine.

## How to test

Run the authored happy path plus blank/invalid/error/conflict states in the real interface. Compare relevant desktop/phone/narrow-slot views with Figma, using light/dark and another theme. Verify changed shared exports and affected Storybook consumers. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/ui_old/src/customizers/component-customizer/ComponentCustomizer.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/customizers/component-customizer/ComponentCustomizer.tsx)
- [packages/ui_old/src/editors/section-inspector/SectionInspector.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/editors/section-inspector/SectionInspector.tsx)
- [packages/ui_old/src/editors/options-editor/options-editor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/editors/options-editor/options-editor.tsx)
- [packages/ui_old/src/pageforge/section-editor/section-editor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/pageforge/section-editor/section-editor.tsx)
- [apps/my-dev-studio/views/pageforge/page-builder.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/my-dev-studio/views/pageforge/page-builder.tsx)

## PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ

[Open task](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R04, SB-R05, SB-R06, SB-R07, SB-R08, SB-R09, SB-R10. Status: **Not started**.

## Objective

Prove the foundation on three different real section shapes before starting the full library conversion.

## Current evidence

The existing Section Library plan chooses Services as its pilot. Gallery and FAQ add media/collection and disclosure behavior. These are pilot slices of SEC-CC-01/04/07, not prerequisites requiring those entire categories to finish.

## Scope

- Build Services with optional complete heading, cards and full Background configuration; Gallery with actual approved media and a supported collection layout; FAQ with accessible accordion items.
- Author or import each fixture, change representative layouts/variants including advanced background settings, edit nested content, duplicate/reorder and save/reload.
- Exercise JSON export/import through the existing supported contract, nested asset/ID handling and an eligible current page preview/publication path. Do not wait for the full future page group editor.
- Contribute matched React/Figma/Storybook evidence to the owning SEC-CC category. Keep not-yet-approved family variants separate from proven ones.
- Record measured usability issues and resolve material foundation gaps before applying the composition broadly.

## Dependencies and boundaries

[PFG-137 · Convert the component builder flow into a document-driven Section Builder](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] All three fixtures complete author → edit → save → reload → preview with preserved fields and IDs.
- [ ] Each consumes the canonical Frame/Header/Heading and appropriate Background/Card/layout adapters, with no copied alternative implementation.
- [ ] A current eligible public renderer consumes the same content; draft edits leave an existing release unchanged.
- [ ] Full base variant coverage is supported by PFG-131/132 tests and representative integrated compositions; keyboard, touch, reduced motion and responsive containment are evidenced.
- [ ] A concrete handoff names the stable schema/registry/operations/editor exports and remaining limitations for PFG-108/122/123; broad category migration can now start.

## How to test

Execute the three complete journeys in a test environment, including at least one nested duplication, stale save, unsupported import and advanced background/card combination. Record commit, actor, fixture, viewport/theme, expected/actual and evidence URLs. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [packages/ui/src/sections/section/index.ts](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/section/index.ts)
- [packages/ui_old/src/pageforge/page-composition/page-composition.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/pageforge/page-composition/page-composition.tsx)
- [docs/reference/section-layout-inventory.md](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/docs/reference/section-layout-inventory.md)
- [docs/reference/pageforge-section-migration.md](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/docs/reference/pageforge-section-migration.md)

Complete source/migration register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99).

## PFG-139 · Consolidate Mezatonline section consumers onto the shared composition

[Open task](https://app.notion.com/p/43131f7bdb56810a9fe2c5f1d91b681a)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R03, SB-R11, SB-R12. Status: **Not started**.

## Objective

Apply the shared section foundation to the app-local section pieces cited by Yusuf while preserving marketplace behavior and app ownership.

## Current evidence

apps/mezatonline/app/sections/section exists and contains local frame, header, heading, item-card and surface contracts alongside the shared package equivalents.

## Scope

- Read Mezatonline AGENTS, product/design contracts and actual consumers before migration. Classify each local part as reuse unchanged, compose/adapt, shared extension or app-specific.
- Replace duplicated generic frame/background/card/header logic with public shared exports where compatible; keep marketplace data, authenticated actions and domain configuration in Mezatonline adapters.
- Use the completed shared SectionHeading when a local header can consume it; preserve any required app behavior explicitly instead of deleting it during consolidation.
- Update affected imports/exports, consumers, stories and manual verification guidance together. Do not retain deep imports or forwarding modules as a permanent alternate system.

## Dependencies and boundaries

[PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] Every app-local section helper and its consumer has an explicit migration outcome; generic capabilities use the shared implementation.
- [ ] Existing marketplace content, accessible structure, interactions, variants and theme behavior are retained.
- [ ] The shared UI package does not acquire marketplace auth/services/transaction dependencies.
- [ ] Affected Mezatonline checks and representative rendered consumers pass before retiring replaced helpers; app-specific exceptions remain documented rather than silently lost.

## How to test

Run the owning app’s affected type/build/story or route checks and exercise representative migrated consumers with existing fixtures. Compare before/after content, focus, responsive layout and theme behavior; keep transaction/provider verification separate. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [apps/mezatonline/app/sections/section/section-frame.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/mezatonline/app/sections/section/section-frame.tsx)
- [apps/mezatonline/app/sections/section/section-header.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/mezatonline/app/sections/section/section-header.tsx)
- [apps/mezatonline/app/sections/section/section-item-card.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/mezatonline/app/sections/section/section-item-card.tsx)
- [apps/mezatonline/app/sections/section/section-surface.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/mezatonline/app/sections/section/section-surface.tsx)
- [apps/mezatonline/AGENTS.md](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/apps/mezatonline/AGENTS.md)

## PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff

[Open task](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728)

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Requirements: SB-R11, SB-R12. Status: **Not started**.

## Objective

Close the complete requested section conversion with a source-backed coverage register, reusing the existing fifteen category tasks for implementation.

## Current evidence

Pinned PR #233 has 15 categories, 79 families and 142 mapped Figma masters. Masters include section layouts and support cards/rows; neither 142 nor 821 changed files is a count of authorable section kinds. The full inventory has been captured, but migration/visual/runtime completion is not verified.

## Scope

- Execute family conversion under SEC-CC-00–14 after the foundation proof. Every family/component and real supported variant in the pinned PR inventory maps to its existing category owner. These dependencies require their relevant section-migration evidence, not whole-ticket Done status, unrelated proposed additions or Code Connect publication.
- Refresh renames/deletions and newly landed source against the actual implementation ref. Add a row for newly discovered variants; never silently shrink the denominator.
- Require shared frame/header/heading/background/card/layout composition where relevant, plus schema, renderer, inspector, fixture and explicit product adapter/public eligibility for specialized app specimens.
- Preserve full native family layouts, authored fields, base variants and existing behavior. An intentionally absent header/card/background needs a reason; not every section must render all parts.
- Verify package exports, catalog/source generation, relevant old/new document compatibility, save/reload, scoped UI behavior and consumer evidence. Keep Code Connect local validation, authenticated dry-run and authorized publication separate.
- Hand the stable contracts to PFG-108/109/110/111/113/116/118/119/122/123. Page Builder integration is downstream; it is not a prerequisite for the section core or a new duplicate migration project.

## Dependencies and boundaries

[PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead), [PFG-139 · Consolidate Mezatonline section consumers onto the shared composition](https://app.notion.com/p/43131f7bdb56810a9fe2c5f1d91b681a), [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb), [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8), [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02), [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00), [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb), [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302), [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5), [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac), [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88), [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176), [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee), [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f), [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103), [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc), [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae)

This card owns only its named deliverable. Reuse the current shared schema/renderer/editor/services, semantic tokens and package exports. Foundation component cards prove API/schema/control-metadata and fixture behavior; PFG-137/138 prove the actual composed editor and persisted UI journey. Do not make early component completion wait for its downstream editor. Category dependencies in PFG-140 mean required migration evidence, not whole-ticket closure or Code Connect publication. Do not assume a source file, Figma screen or planning status proves runtime completion.

## Acceptance criteria

- [ ] All 79 pinned families and 142 mapped masters are accounted for in the register, with exact component/variant rows refreshed against the final source and approved designs.
- [ ] Every in-scope component/variant is converted and evidenced, or remains visibly Blocked/Not verified; full epic completion cannot be claimed while such required rows remain unresolved without an explicit scope decision.
- [ ] All base Background/Card capabilities remain available after family conversion; no renderer/editor/schema path silently drops a field or forces a different variant.
- [ ] Specialized Calendar/checkout/fitness/chat/etc. presentation retains its app adapter and access rules; a static specimen is not reported as a working backend integration.
- [ ] Source, native design, fixture/runtime and Code Connect evidence remain separate. Update the manual feature guide and How to test with actually executed results.

## How to test

Reconcile the final source manifest to all fifteen category checklists. Verify no unassigned family/component or missing schema/control/renderer mapping; run the applicable shared/core journeys and representative consumer regression checks. Capture unconverted/blocked variants explicitly. Not run now.

Record the environment, commit, fixture/actor, steps, expected and actual result, and evidence link. Apply affected repository checks and update the owning manual feature guide when implementing. Preserve old drafts/releases and unrelated consumers. No implementation verification was run when this ticket was created.

## Start in the repository

- [docs/reference/section-layout-inventory.md](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/docs/reference/section-layout-inventory.md)
- [docs/reference/pageforge-section-migration.md](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/docs/reference/pageforge-section-migration.md)
- [.agents/plans/figma-section-catalog](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/.agents/plans/figma-section-catalog)
- [.agents/plans/2026-12-08-ui-implementation-and-code-connect-plan.md](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/.agents/plans/2026-12-08-ui-implementation-and-code-connect-plan.md)

Complete source/migration register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99).

## Complete source coverage gate

- [ ] Reconcile all 79 families / 142 catalogue masters, all 232 surviving implementation sources (226 family + 6 support), eight removed implementation paths, and the extra BlogPage mapping.
- [ ] Every one of 752 section-tree changed paths and relevant remaining PR dependencies has a role-appropriate disposition; all 821 PR paths remain in the provenance inventory.
- [ ] Required family/variant conversions are evidenced; retained support/helpers have explicit compatibility evidence. A native mapping is not required for every internal helper, and no fabricated public JSON definition is created for app-only code.

Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db).

## Existing-work reconciliation

The additions below preserve original records and acceptance history. They are dependency/scope additions, not completion claims.

## PFG-108

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Use [PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed) as the nested section contract. This task continues to own page groups, slots, placements, reading order and placement presentation. Section documents own their internal composition/content; do not copy them into another page-local schema. The section core does not depend on completion of this page-model task.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-109

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Include [PFG-134 · Render composed section documents with compatible readers and persistence validation](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995) in reader-first compatibility for new section documents and adapters. Cover old PageForge v1 and portfolio fixtures, saved section references, nested assets and immutable releases. Compatible readers precede new writers; a migrated draft must not rewrite an active or historical release.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-110

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Coordinate with [PFG-135 · Apply section edits through shared revisions, persistence and undo history](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c) so page/group and internal-section operations share one expected-revision, idempotency, atomic-batch and undo/history protocol. Existing PFG-005 services are reused. The section core can extend that protocol before the full advanced group UI is complete; neither workstream creates a second history/save store. Define nested ID remapping and cross-layer batch boundaries together.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-111

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Consume [PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b) and [PFG-131 · Add SectionBackground with full Background variant and layer parity](https://app.notion.com/p/43131f7bdb5681dba82ef70ae57a9dbf) for the common frame/background contract. This page task owns available width, page/group containment, outer spacing and placement overrides. A section fills its allocated slot and owns inner composition; define one effective-value cascade and Reset behavior. Preserve all underlying Background axes rather than reducing page integration to a few presets.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-113

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Reuse the section selection/inspector conventions and host API from [PFG-137 · Convert the component builder flow into a document-driven Section Builder](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5) when a section is selected inside the page canvas. Keep page group/slot resizing and movement in this task, with keyboard alternatives. Do not fork another section editor or conflicting selection/history state. The embedded reusable foundation is proven by [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead).

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-116

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Use the preview host contract from [PFG-137 · Convert the component builder flow into a document-driven Section Builder](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5). Device frame, zoom, editor selection, inspected theme and playing a carousel/tab/accordion in preview remain ephemeral. Test narrow slots on wide pages as well as narrow viewports. Preview controls do not change authored width, create revisions or reset saved Background/Card values.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-118

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Expanded AI proposals consume the registered section schema from [PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed) and typed operations from [PFG-135 · Apply section edits through shared revisions, persistence and undo history](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c). They must preserve the complete Background/Card configuration and nested IDs, and reject unsupported or conflicting values before application. Existing page milestone/provider gates remain. Manual Section Builder completion does not depend on AI.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-119

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Use the same section operations and shared history as [PFG-135 · Apply section edits through shared revisions, persistence and undo history](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c), embedded through the page editor. Review must expose relevant content/layout/style changes, including Background/Card settings and incompatible conversions. Preserve the existing explicit review/apply/undo, revision and provider gates; do not create an alternate section proposal store.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-122

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

This card is the **Page Builder integration consumer** of [PFG-137 · Convert the component builder flow into a document-driven Section Builder](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5) and the proven [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead) foundation. Embed the reusable Section Builder; retain all original heading, rich-text, image and button acceptance, slot movement, validation and round-trip behavior. The existing PFG-108/110/113/117 prerequisites stay here. They are not prerequisites for Section Builder core, avoiding a cycle.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

### PFG-123

## Section Builder dependency update · 9 December 2026

Foundation: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52).

Reuse section serialization, registry validation and nested ID/reference remapping from [PFG-129 · Define the versioned section composition contract and registry](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed), [PFG-135 · Apply section edits through shared revisions, persistence and undo history](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c) and [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). This existing task remains the owner of personal section/group preset persistence and independent page copies. Inserted copies preserve complete Card/Background values and approved assets but receive independent identities; editing a preset must not unexpectedly mutate old drafts or releases. No second preset service belongs to the Section Builder epic.

**How to verify the integration:** use the canonical section fixtures and operation/schema contract in this task's existing checks; preserve authored fields, identities, applicable access and release behavior. Record executed evidence when implemented. This dependency update does not mark the task or the new integration implemented.

## Section Library parent and category migration additions

### SEC-CC

## Section Builder integration contract · 9 December 2026

[MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52) now owns the common section document/registry, shared Frame/Header/complete Heading/Background/Card composition, compatible renderer, edit operations, native editor design and authoring flow. The existing fifteen SEC-CC category cards remain the implementation owners for complete family conversion; no second family backlog was created.

The selected sequence is shared foundation → editor/Figma → Services, Gallery and FAQ proof ([PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead)) → broad category conversion → [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Services remains the established pilot. Independent families may proceed after their actual prerequisites; unapproved additions or mismatched native variants are held individually.

Coverage includes 79 families, 142 catalogue masters, 232 surviving changed implementation TSX files (226 family + six support), eight removed implementation paths and the additional BlogPage mapping. Master counts are not authorable-kind counts. Use [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99) and [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db) for ownership and actual evidence.

All Card and Background capabilities must survive in the adapter, JSON, controls and renderer. Details: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867). Application data/actions remain with their app owners. Retain the original native design, React/Storybook, local mapping, authenticated dry-run and explicitly authorized Code Connect publication gates separately.

The category additions preserve existing IDs, properties, status and history. Planning does not establish migration completion.

### SEC-CC-00

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

**Ownership clarification:** this category retains the Heading, Rich Text, Accordion Section, Tabbed Section and Custom Content families. It does not own a duplicate Section Builder engine.

### SEC-CC-01

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-02

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-03

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-04

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

**Additional source mapping:** include BlogPageSection.tsx and BlogPageSection.figma.ts under the Blog Post family. This local mapping is additional to the 142 catalogue masters and must be retained or explicitly reconciled.

### SEC-CC-05

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-06

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-07

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-08

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

**Explicit catalogue addition:** include Notifications in this category's migration scope, alongside the families already listed above.

### SEC-CC-09

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-10

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

**Explicit catalogue addition:** include Event Detail in this category's migration scope, preserving its existing ownership notes.

### SEC-CC-11

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-12

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

### SEC-CC-13

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

**Explicit catalogue addition:** include Job Detail in this category's migration scope, preserving its existing ownership notes.

### SEC-CC-14

## Section Builder migration contract · 9 December 2026

Foundation epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Complete family register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). Full Card/Background contract: [Section Builder — Component Capability Parity](https://app.notion.com/p/43131f7bdb5681bfbf8fea92d06fb867).

**Sequence:** broad family conversion follows [PFG-138 · Prove end-to-end section authoring with Services, Gallery and FAQ](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). The named Services, Gallery and FAQ pilot slices may supply that proof before their entire category is complete. These are additions to this existing category's implementation scope; its identity, original acceptance history and status remain unchanged.

- [ ] Account for every in-scope PR #233 family, real layout/variant and source/helper/editor file in this category, including rows without a direct Figma master. Refresh the pinned source/ref when the PR lands.
- [ ] Compose the canonical SectionFrame and eligible SectionHeader/complete SectionHeading, SectionBackground, SectionCard and collection parts. Preserve every supported base capability and authored field; keep intentionally absent parts absent.
- [ ] Supply the registered schema, renderer, inspector/control mapping and fixture where authoring applies. Otherwise document the app-specific or support adapter, retained behavior and publication eligibility. A static app specimen does not prove a working backend.
- [ ] Verify serialized content and supported save/reload/import/export paths, compatible variant changes, stable IDs and copy remapping. Record relevant desktop/mobile/narrow-container, theme, keyboard/touch and reduced-motion evidence.
- [ ] Link actual results to [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep unknown/unapproved variants visibly unresolved; no silent denominator reduction. Preserve existing native Figma, Storybook and Code Connect checks.

**Completion boundary:** PFG-140 consumes the section migration evidence from this category, not necessarily whole-ticket Done status. Authenticated Code Connect dry-run, separately authorized publication and unrelated proposal additions keep their own gates.

**How to test this addition:** compare each mapped family/variant against its source and approved native reference; execute applicable section authoring and consumer fixtures; inspect exact saved values and existing-release compatibility. Record environment, commit, actors, steps and actual evidence. All new migration checks are **Not run / Not verified** at planning time.

## Complete family migration register

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Completion gate: [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Category implementation remains in [SEC-CC · Section Library implementation & Code Connect](https://app.notion.com/p/43131f7bdb56816fadf0f7e45a0bff72) and its fifteen existing cards.

## Scope baseline

Source inventory: [PR #233](https://github.com/yusufyilmz/devhub-showcase/pull/233), open draft at [d940422](https://github.com/yusufyilmz/devhub-showcase/commit/d940422f0ab7485ef046df422ce9f1a57ee58cb9); current main [a33ccfe](https://github.com/yusufyilmz/devhub-showcase/commit/a33ccfe5437571806ff13a9ce8904a226191031d). The complete PR file list was paginated and captured. All 232 surviving changed section TSX implementation files were retrieved and mechanically scanned, with representative implementation review. This is not line-by-line semantic or runtime/visual verification of every file.

**15 categories · 79 families · 142 mapped Figma masters.** Masters include sections, layouts, rows and cards. Their repository mapping readback is source evidence, not proof of current native design or React visual parity. Source/variant registration must be reconciled against the actual merged implementation ref before conversion.

## Per-family migration acceptance

- Use the shared Frame and eligible Header/complete Heading/Background/Card/layout composition; preserve intentionally absent parts rather than forcing every part into every section.
- Preserve every family layout, variant, authored field and supported base capability. Record schema/renderer/inspector/fixture bindings and explicit exceptions.
- Keep stable identities for edits/moves and remap nested identities/references for copies. Save/reload and supported import/export must preserve values.
- Keep domain actions/data with app adapters. Mark authorable/public/app-only/support/proposal scope explicitly; a dashboard or checkout specimen does not establish backend availability or permission to publish private data.
- Capture relevant responsive/container, theme, keyboard/touch, reduced-motion and compatibility evidence. Keep native Figma, local mapping, authenticated Code Connect dry-run and authorized publication readback separate.
- Record Not started/Not verified/Blocked honestly. Required unresolved rows keep full conversion open unless Yusuf explicitly changes the scope.

The category tasks include the same checklist. Pilot slices in Services, Gallery and FAQ can be implemented before whole-category completion; broad migration begins after PFG-138. No duplicate family task backlog has been created.

## Category totals

| Owner | Families | Mapped masters | Scope |
| --- | --- | --- | --- |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | 5 | 8 | Heading, Rich Text, Accordion Section, Tabbed Section, Custom Content |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | 3 | 9 | Services, Features, Pricing & Plans |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | 5 | 10 | Hero, About, Profile, Team, Summary |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | 9 | 23 | Projects, Case Study, Experience, Education, Skills & Expertise, Languages, Downloads, Timeline, Project facts · Case study |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | 8 | 15 | Showcase, Gallery, Video, Social Feed, Posts Grid, Article Content, Article intro · Reading layout, Blog Post |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | 6 | 10 | Contact Information, Contact Form, CTA, Newsletter, Social Links, Announcement |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | 2 | 4 | Programs, Research & Teaching |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | 5 | 9 | FAQ, How To, Quickstart, Legal Text, Table of Contents |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | 7 | 13 | Dashboard Summary, Calendar, Task Planner, Board Collection, Kanban Board, Reminders, Notifications |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | 7 | 12 | Product Grid, Product Detail, Collection Grid, Menu, Property Listings, Cart & Checkout, Order Summary |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | 4 | 6 | Event Listings, Event Schedule, Booking Link, Event Detail |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | 6 | 7 | Testimonials, Reviews, Referrals, Clients, Credentials & Recognition, Stats |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | 5 | 7 | Fitness Metrics, Fitness Agenda, Fitness Week, Workout, Meal |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | 4 | 6 | Job Listings, Job Tracker, Role overview, Job Detail |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | 3 | 3 | Assistant Conversation, Chat Welcome, AI Prompt Starter |

## Complete family register

The rows below account for every pinned family. All migration evidence begins **Not verified**; existing code or mapping claims do not close this new composition migration. Detailed exported JSON retains all142 master records, exact paths, mapped property values and the full changed-file provenance.

| Category owner | Family | Masters | Source directory | Layout IDs found in inspected source | Migration evidence |
| --- | --- | --- | --- | --- | --- |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | [Accordion Section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4946) | 3 | [packages/ui_old/src/sections/structure-and-composition/accordion-section/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/accordion-section/) | See family source/mapping | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | [Custom Content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4947) | 2 | [packages/ui_old/src/sections/structure-and-composition/custom-content/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/custom-content/) | See family source/mapping | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | [Heading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1481) | 1 | [packages/ui_old/src/sections/structure-and-composition/heading/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/heading/) | See family source/mapping | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | [Rich Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1484) | 1 | [packages/ui_old/src/sections/structure-and-composition/rich-text/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/rich-text/) | See family source/mapping | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | [Tabbed Section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4948) | 1 | [packages/ui_old/src/sections/structure-and-composition/tabbed-section/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/tabbed-section/) | See family source/mapping | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | [Features](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4951) | 1 | [packages/ui_old/src/sections/services-and-pricing/features/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/features/) | See family source/mapping | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | [Pricing & Plans](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-847) | 5 | [packages/ui_old/src/sections/services-and-pricing/pricing-and-plans/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/) | See family source/mapping | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | [Services](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-846) | 3 | [packages/ui_old/src/sections/services-and-pricing/services/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/services/) | See family source/mapping | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | [About](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-849) | 2 | [packages/ui_old/src/sections/introduction-and-identity/about/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/about/) | See family source/mapping | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | [Hero](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-848) | 3 | [packages/ui_old/src/sections/introduction-and-identity/hero/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/) | See family source/mapping | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | [Profile](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1482) | 1 | [packages/ui_old/src/sections/introduction-and-identity/profile/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/profile/) | See family source/mapping | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | [Summary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1917) | 1 | [packages/ui_old/src/sections/introduction-and-identity/summary/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/summary/) | See family source/mapping | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | [Team](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1483) | 3 | [packages/ui_old/src/sections/introduction-and-identity/team/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/team/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Case Study](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2947) | 1 | [packages/ui_old/src/sections/portfolio-and-resume/case-study/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/case-study/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Downloads](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1912) | 2 | [packages/ui_old/src/sections/portfolio-and-resume/downloads/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/downloads/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Education](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-852) | 3 | [packages/ui_old/src/sections/portfolio-and-resume/education/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/education/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Experience](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-851) | 3 | [packages/ui_old/src/sections/portfolio-and-resume/experience/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/experience/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Languages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1911) | 2 | [packages/ui_old/src/sections/portfolio-and-resume/languages/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/languages/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Project facts · Case study](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2247-3284) | 1 | [packages/ui_old/src/sections/portfolio-and-resume/project-facts-case-study/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/project-facts-case-study/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Projects](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-850) | 3 | [packages/ui_old/src/sections/portfolio-and-resume/projects/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Skills & Expertise](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-853) | 5 | [packages/ui_old/src/sections/portfolio-and-resume/skills-and-expertise/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/) | See family source/mapping | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [Timeline](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4431) | 3 | [packages/ui_old/src/sections/portfolio-and-resume/timeline/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/timeline/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Article Content](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2948) | 1 | [packages/ui_old/src/sections/media-and-editorial/article-content/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/article-content/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Article intro · Reading layout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2233-2102) | 1 | [packages/ui_old/src/sections/media-and-editorial/article-intro-reading-layout/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/article-intro-reading-layout/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Blog Post](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2293-843) | 1 | [packages/ui_old/src/sections/media-and-editorial/blog-post/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Gallery](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2942) | 3 | [packages/ui_old/src/sections/media-and-editorial/gallery/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/gallery/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Posts Grid](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2951) | 2 | [packages/ui_old/src/sections/media-and-editorial/posts-grid/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/posts-grid/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2940) | 3 | [packages/ui_old/src/sections/media-and-editorial/showcase/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/showcase/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Social Feed](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-855) | 2 | [packages/ui_old/src/sections/media-and-editorial/social-feed/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/social-feed/) | See family source/mapping | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [Video](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-854) | 2 | [packages/ui_old/src/sections/media-and-editorial/video/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/video/) | See family source/mapping | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | [Announcement](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5721) | 1 | [packages/ui_old/src/sections/contact-and-conversion/announcement/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/announcement/) | See family source/mapping | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | [CTA](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3501) | 1 | [packages/ui_old/src/sections/contact-and-conversion/cta/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/cta/) | See family source/mapping | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | [Contact Form](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3508) | 1 | [packages/ui_old/src/sections/contact-and-conversion/contact-form/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-form/) | See family source/mapping | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | [Contact Information](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3503) | 3 | [packages/ui_old/src/sections/contact-and-conversion/contact-information/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-information/) | See family source/mapping | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | [Newsletter](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3509) | 1 | [packages/ui_old/src/sections/contact-and-conversion/newsletter/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/newsletter/) | See family source/mapping | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | [Social Links](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4430) | 3 | [packages/ui_old/src/sections/contact-and-conversion/social-links/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/social-links/) | See family source/mapping | Not verified |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | [Programs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2013-879) | 2 | [packages/ui_old/src/sections/education-and-learning/programs/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/education-and-learning/programs/) | See family source/mapping | Not verified |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | [Research & Teaching](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2012-987) | 2 | [packages/ui_old/src/sections/education-and-learning/research-and-teaching/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/education-and-learning/research-and-teaching/) | See family source/mapping | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | [FAQ](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4428) | 2 | [packages/ui_old/src/sections/help-and-reference/faq/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/faq/) | See family source/mapping | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | [How To](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4429) | 2 | [packages/ui_old/src/sections/help-and-reference/how-to/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/how-to/) | See family source/mapping | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | [Legal Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1485) | 1 | [packages/ui_old/src/sections/help-and-reference/legal-text/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/legal-text/) | See family source/mapping | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | [Quickstart](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1487) | 2 | [packages/ui_old/src/sections/help-and-reference/quickstart/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/quickstart/) | See family source/mapping | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | [Table of Contents](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1486) | 2 | [packages/ui_old/src/sections/help-and-reference/table-of-contents/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/table-of-contents/) | See family source/mapping | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [Board Collection](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5684) | 1 | [packages/ui_old/src/sections/tasks-and-productivity/board-collection/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/board-collection/) | See family source/mapping | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [Calendar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-856) | 4 | [packages/ui_old/src/sections/tasks-and-productivity/calendar/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/calendar/) | See family source/mapping | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [Dashboard Summary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4425) | 2 | [packages/ui_old/src/sections/tasks-and-productivity/dashboard-summary/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/dashboard-summary/) | See family source/mapping | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [Kanban Board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-858) | 1 | [packages/ui_old/src/sections/tasks-and-productivity/kanban-board/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/kanban-board/) | See family source/mapping | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [Notifications](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2361-1355) | 1 | [packages/ui_old/src/sections/tasks-and-productivity/notifications/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/notifications/) | See family source/mapping | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [Reminders](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5928) | 1 | [packages/ui_old/src/sections/tasks-and-productivity/reminders/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/reminders/) | See family source/mapping | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [Task Planner](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-857) | 3 | [packages/ui_old/src/sections/tasks-and-productivity/task-planner/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/task-planner/) | See family source/mapping | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [Cart & Checkout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1993-909) | 1 | [packages/ui_old/src/sections/commerce-and-catalogs/cart-and-checkout/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/cart-and-checkout/) | See family source/mapping | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [Collection Grid](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5720) | 1 | [packages/ui_old/src/sections/commerce-and-catalogs/collection-grid/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/collection-grid/) | See family source/mapping | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [Menu](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3507) | 3 | [packages/ui_old/src/sections/commerce-and-catalogs/menu/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/menu/) | See family source/mapping | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [Order Summary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2057-1003) | 1 | [packages/ui_old/src/sections/commerce-and-catalogs/order-summary/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/order-summary/) | See family source/mapping | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [Product Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5719) | 1 | [packages/ui_old/src/sections/commerce-and-catalogs/product-detail/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/product-detail/) | See family source/mapping | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [Product Grid](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3502) | 2 | [packages/ui_old/src/sections/commerce-and-catalogs/product-grid/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/product-grid/) | See family source/mapping | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [Property Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4423) | 3 | [packages/ui_old/src/sections/commerce-and-catalogs/property-listings/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/property-listings/) | See family source/mapping | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | [Booking Link](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-3505) | 2 | [packages/ui_old/src/sections/events-and-booking/booking-link/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/booking-link/) | See family source/mapping | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | [Event Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2346-1095) | 1 | [packages/ui_old/src/sections/events-and-booking/event-detail/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/event-detail/) | See family source/mapping | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | [Event Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5686) | 1 | [packages/ui_old/src/sections/events-and-booking/event-listings/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/event-listings/) | See family source/mapping | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | [Event Schedule](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5722) | 2 | [packages/ui_old/src/sections/events-and-booking/event-schedule/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/event-schedule/) | See family source/mapping | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | [Clients](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2941) | 1 | [packages/ui_old/src/sections/trust-and-social-proof/clients/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/clients/) | See family source/mapping | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | [Credentials & Recognition](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-2946) | 2 | [packages/ui_old/src/sections/trust-and-social-proof/credentials-and-recognition/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/) | See family source/mapping | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | [Referrals](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1909) | 1 | [packages/ui_old/src/sections/trust-and-social-proof/referrals/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/referrals/) | See family source/mapping | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | [Reviews](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1910) | 1 | [packages/ui_old/src/sections/trust-and-social-proof/reviews/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/reviews/) | See family source/mapping | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | [Stats](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4949) | 1 | [packages/ui_old/src/sections/trust-and-social-proof/stats/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/stats/) | See family source/mapping | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | [Testimonials](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2040-102497) | 1 | [packages/ui_old/src/sections/trust-and-social-proof/testimonials/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/testimonials/) | See family source/mapping | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | [Fitness Agenda](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5925) | 1 | [packages/ui_old/src/sections/fitness-and-nutrition/fitness-agenda/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-agenda/) | See family source/mapping | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | [Fitness Metrics](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5923) | 1 | [packages/ui_old/src/sections/fitness-and-nutrition/fitness-metrics/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-metrics/) | See family source/mapping | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | [Fitness Week](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5927) | 1 | [packages/ui_old/src/sections/fitness-and-nutrition/fitness-week/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-week/) | See family source/mapping | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | [Meal](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5924) | 1 | [packages/ui_old/src/sections/fitness-and-nutrition/meal/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/meal/) | See family source/mapping | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | [Workout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5926) | 3 | [packages/ui_old/src/sections/fitness-and-nutrition/workout/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/workout/) | See family source/mapping | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | [Job Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2354-5906) | 1 | [packages/ui_old/src/sections/jobs-and-career/job-detail/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-detail/) | See family source/mapping | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | [Job Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-859) | 3 | [packages/ui_old/src/sections/jobs-and-career/job-listings/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-listings/) | See family source/mapping | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | [Job Tracker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5953) | 1 | [packages/ui_old/src/sections/jobs-and-career/job-tracker/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-tracker/) | See family source/mapping | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | [Role overview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2234-1051) | 1 | [packages/ui_old/src/sections/jobs-and-career/role-overview/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/role-overview/) | See family source/mapping | Not verified |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | [AI Prompt Starter](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1459) | 1 | [packages/ui_old/src/sections/assistant-and-chat/ai-prompt-starter/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/assistant-and-chat/ai-prompt-starter/) | See family source/mapping | Not verified |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | [Assistant Conversation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-6391) | 1 | [packages/ui_old/src/sections/assistant-and-chat/assistant-conversation/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/assistant-and-chat/assistant-conversation/) | See family source/mapping | Not verified |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | [Chat Welcome](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1928-1457) | 1 | [packages/ui_old/src/sections/assistant-and-chat/chat-welcome/](https://github.com/yusufyilmz/devhub-showcase/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/assistant-and-chat/chat-welcome/) | See family source/mapping | Not verified |

## Component and support coverage — additional completion denominator

The 79 family rows and 142 catalog masters are the design-family register. They are **not a complete source-file register**. The pinned PR has **232 surviving changed section implementation TSX files in total: 226 family files plus six shared/support/consumer files**. Of the 226 family files, 134 are directly referenced by the 142 catalog masters' source metadata; 92 additional family implementation/editor/helper files also require a recorded disposition. One of those 92 is BlogPageSection, which has an extra local Code Connect file outside the 142-master catalog register.

Use the accompanying `component-source-register.csv` as the implementation checklist: one row for each of the 232 surviving source files, with exact path, prior renamed path, category or shared owner, direct catalog-master links, local mapping paths, eligibility review and evidence status. All rows begin **Not verified**. A file row is not a claim that the file is a standalone authorable section. Shared helpers, editors and consumers can be retained when appropriate, but require an explicit compatibility disposition and evidence rather than disappearing from the denominator.

### Six shared/support/consumer outcomes

| Source path | Owner | Required outcome |
| --- | --- | --- |
| `packages/ui_old/src/sections/home-section/faq.tsx` | PFG-140 | Preserve homepage FAQ content, semantics and shared-component compatibility. |
| `packages/ui_old/src/sections/home-section/hero.tsx` | PFG-140 | Preserve homepage Hero behavior, media and responsive layout. |
| `packages/ui_old/src/sections/live-section-preview/live-section-preview.tsx` | PFG-137, PFG-140 | Preserve gallery/preview selection and rendering while connecting new definitions. |
| `packages/ui_old/src/sections/renderers/renderers.tsx` | PFG-134, PFG-140 | Preserve registered portfolio renderer kinds, stable anchors, visibility and authorized content. |
| `packages/ui_old/src/sections/section/section-content-frame.tsx` | PFG-130, PFG-140 | Consolidate shared frame/header/heading composition without narrowing existing heading capabilities. |
| `packages/ui_old/src/sections/studio/configured-section.tsx` | PFG-134, PFG-140 | Preserve portfolio source filtering, selected item identity, renderer aliases and anchors. |

These are shared/consumer outcomes, not six additional catalog families or six new public section types. PFG-140 owns reconciliation; named foundation/editor tasks implement the applicable change.

### Additional mapping and legacy paths

SEC-CC-04 also accounts for `packages/ui_old/src/sections/media-and-editorial/blog-post/BlogPageSection.figma.ts` and its `BlogPageSection.tsx` source. The local changed mapping count is 143 surviving files, while the approved catalog register contains 142 master rows. Preserve or explicitly reconcile this extra mapping; do not silently remove it to match the catalog count.

`removed-component-lineage.csv` contains the eight removed implementation TSX paths with candidate replacements and owners. Confirm replacement/retirement and compatible exports. A matching filename is only a candidate, not proof of behavioral equivalence. Renamed paths remain attached to their current source row; all 447 PR renames retain their previous filenames in the full changed-file register.

`section-file-register.csv` records **all 752 changed paths under `packages/ui/src/sections/`**, including implementation, exports, styles, assets, stories, tests, mappings and removals. Each needs the disposition appropriate to its role. The full 821-path PR manifest additionally retains the 69 paths outside that section tree for shared dependencies and compatibility review. Do not treat styles, tests or removed paths as new section definitions.

### PFG-140 completion condition

- Account for all 79 families and 142 catalog masters **and** all 232 surviving implementation source rows (226 family + six support), the extra BlogPage mapping and eight removed implementation paths. Refresh these counts against the actual merged ref before implementation.
- Reconcile the 752 section-tree file dispositions and relevant remaining PR dependencies. Existing category owners cover every family helper/editor/source, even when it has no direct catalog master. PFG-140 covers cross-category support, consumer and retirement outcomes.
- Every required migration or compatibility row is evidenced or remains visibly Not verified/Blocked. Retained-with-evidence is valid for a helper/consumer that needs no structural rewrite; it is not permission to omit a requested family/variant conversion. Any public-authoring or schema mapping that does not apply must have a reason rather than a fabricated definition or backend.

This source register supplements the design/variant register. Completing one does not automatically complete the other.

Complete source checklist: [Section Builder — Source Component Inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db).

## Complete implementation-source register

Epic: [MVP-E09 · Section Builder](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52). Family/design register: [Section Builder — Complete Section Migration Register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99). Reconciliation owner: [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728).

## Source coverage

This is the complete implementation-source checklist for pinned PR #233: **232 surviving changed section TSX files = 226 family files + six shared/support/consumer files**. The family files include 134 directly named by the 142 catalogue masters, 91 additional helpers/editors/implementations, and BlogPageSection with an extra local mapping. A source row is not a claim that the file is a standalone authorable section. All migration evidence starts Not verified.

Every relevant family component is converted under its SEC-CC owner; unchanged helpers/support consumers may be retained with explicit compatibility evidence. The exported registers also track all 752 section-tree changed paths and all 821 PR paths, including styles, exports, stories, tests, mappings and assets. These files are support/dependency dispositions, not new section types.

## All current implementation sources

| Owner | Family or support role | Source at pinned PR head | Coverage class | Evidence |
| --- | --- | --- | --- | --- |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | AI Prompt Starter | [AIPromptStarter.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/assistant-and-chat/ai-prompt-starter/AIPromptStarter.tsx) | catalog-master-source | Not verified |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | Assistant Conversation | [AssistantConversation.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/assistant-and-chat/assistant-conversation/AssistantConversation.tsx) | catalog-master-source | Not verified |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | Chat Welcome | [ChatWelcome.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/assistant-and-chat/chat-welcome/ChatWelcome.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Cart & Checkout | [BagCheckoutSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/cart-and-checkout/BagCheckoutSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Collection Grid | [CollectionGridSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/collection-grid/CollectionGridSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Menu | [DishRow.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/menu/DishRow.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Menu | [MenuSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/menu/MenuSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Menu | [MenuSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/menu/MenuSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Order Summary | [OrderSummary.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/order-summary/OrderSummary.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Product Detail | [ProductDetailSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/product-detail/ProductDetailSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Product Grid | [Product.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/product-grid/Product.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Product Grid | [ShopItemsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/product-grid/ShopItemsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Product Grid | [ShopItemsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/product-grid/ShopItemsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Property Listings | [Listing.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/property-listings/Listing.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Property Listings | [PropertyLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/property-listings/PropertyLayouts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Property Listings | [PropertySection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/property-listings/PropertySection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Property Listings | [PropertySectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/commerce-and-catalogs/property-listings/PropertySectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Announcement | [AnnouncementTicker.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/announcement/AnnouncementTicker.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Contact Form | [ContactFormSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-form/ContactFormSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Contact Form | [ContactFormSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-form/ContactFormSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Contact Form | [SectionContactView.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-form/SectionContactView.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Contact Information | [ContactInfoSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-information/ContactInfoSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Contact Information | [ContactInfoSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-information/ContactInfoSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Contact Information | [ContactVisitLayout.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/contact-information/ContactVisitLayout.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | CTA | [CTASection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/cta/CTASection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | CTA | [CTASectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/cta/CTASectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Newsletter | [NewsletterSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/newsletter/NewsletterSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Newsletter | [NewsletterSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/newsletter/NewsletterSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Newsletter | [SectionNewsletterView.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/newsletter/SectionNewsletterView.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Social Links | [SocialLinkRow.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/social-links/SocialLinkRow.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Social Links | [SocialLinks.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/social-links/SocialLinks.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Social Links | [SocialLinksLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/social-links/SocialLinksLayouts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Social Links | [SocialLinksSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/social-links/SocialLinksSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-05 · 03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Social Links | [SocialLinksSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/contact-and-conversion/social-links/SocialLinksSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | Programs | [ProgramsArtwork.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/education-and-learning/programs/ProgramsArtwork.tsx) | catalog-master-source | Not verified |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | Programs | [ProgramsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/education-and-learning/programs/ProgramsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | Research & Teaching | [Entry.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/education-and-learning/research-and-teaching/Entry.tsx) | catalog-master-source | Not verified |
| [SEC-CC-06 · 03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | Research & Teaching | [ResearchTeachingSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/education-and-learning/research-and-teaching/ResearchTeachingSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | Booking Link | [AvailabilityBookingSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/booking-link/AvailabilityBookingSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | Booking Link | [CalendarLinkSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/booking-link/CalendarLinkSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | Booking Link | [CalendarLinkSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/booking-link/CalendarLinkSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | Event Detail | [EventDetailSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/event-detail/EventDetailSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | Event Listings | [EventListingsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/event-listings/EventListingsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | Event Schedule | [EventScheduleSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/events-and-booking/event-schedule/EventScheduleSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Fitness Agenda | [FitnessAgendaSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-agenda/FitnessAgendaSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Fitness Metrics | [FitnessDashboardSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-metrics/FitnessDashboardSection.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Fitness Metrics | [FitnessMetrics.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-metrics/FitnessMetrics.tsx) | catalog-master-source | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Fitness Metrics | [FitnessMetricsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-metrics/FitnessMetricsSection.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Fitness Week | [FitnessWeekSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-week/FitnessWeekSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Fitness Week | [TrainingWeekSelector.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/fitness-week/TrainingWeekSelector.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Meal | [MealSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/meal/MealSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Workout | [SetDetail.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/workout/SetDetail.tsx) | catalog-master-source | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Workout | [SetLogRow.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/workout/SetLogRow.tsx) | catalog-master-source | Not verified |
| [SEC-CC-12 · 03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Workout | [WorkoutSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/fitness-and-nutrition/workout/WorkoutSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | FAQ | [FAQBlock.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/faq/FAQBlock.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | FAQ | [FAQItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/faq/FAQItem.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | FAQ | [FAQSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/faq/FAQSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | FAQ | [FAQSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/faq/FAQSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | How To | [HowToSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/how-to/HowToSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | How To | [HowToSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/how-to/HowToSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | How To | [Step.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/how-to/Step.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | How To | [StepList.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/how-to/StepList.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Legal Text | [LegalTextSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/legal-text/LegalTextSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Legal Text | [LegalTextSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/legal-text/LegalTextSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Quickstart | [QuickstartSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/quickstart/QuickstartSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Quickstart | [QuickstartSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/quickstart/QuickstartSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Quickstart | [TerminalCommand.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/quickstart/TerminalCommand.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Quickstart | [TerminalStep.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/quickstart/TerminalStep.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Table of Contents | [ContentsRow.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/table-of-contents/ContentsRow.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Table of Contents | [TableOfContents.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/table-of-contents/TableOfContents.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Table of Contents | [TableOfContentsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/table-of-contents/TableOfContentsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | Table of Contents | [TableOfContentsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/help-and-reference/table-of-contents/TableOfContentsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Shared/support consumer | [faq.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/home-section/faq.tsx) | shared-support-or-consumer | Not verified |
| [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Shared/support consumer | [hero.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/home-section/hero.tsx) | shared-support-or-consumer | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | About | [AboutMeSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/about/about-me-section/AboutMeSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | About | [AboutSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/about/about-section/AboutSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | About | [AboutSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/about/about-section/AboutSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | About | [PortfolioAboutSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/about/about-section/PortfolioAboutSection.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero | [HeroLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/HeroLayouts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero | [AboutHeroSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/about-hero-section/AboutHeroSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero | [AboutHeroSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/about-hero-section/AboutHeroSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero | [HeroBlock.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/hero-section/HeroBlock.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero | [HeroSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/hero-section/HeroSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero | [HeroSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/hero-section/HeroSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero | [HeroSettingsEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/hero/hero-section/HeroSettingsEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Profile | [ProfileSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/profile/ProfileSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Profile | [ProfileSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/profile/ProfileSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Summary | [SummarySection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/summary/SummarySection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Team | [MemberPortraitCard.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/team/MemberPortraitCard.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Team | [TeamLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/team/TeamLayouts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Team | [TeamSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/team/TeamSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Team | [TeamSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/introduction-and-identity/team/TeamSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Detail | [JobDetail.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-detail/JobDetail.tsx) | catalog-master-source | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Listings | [CareersSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-listings/careers-section/CareersSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Listings | [CareersSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-listings/careers-section/CareersSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Listings | [RoleRow.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-listings/careers-section/RoleRow.tsx) | catalog-master-source | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Listings | [career-editors.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-listings/careers-section/career-editors.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Listings | [JobListingsPublic.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-listings/job-listings/JobListingsPublic.tsx) | catalog-master-source | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Tracker | [JobTracker.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/job-tracker/JobTracker.tsx) | catalog-master-source | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Role overview | [RoleOverview.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/jobs-and-career/role-overview/RoleOverview.tsx) | catalog-master-source | Not verified |
| [PFG-137 · Convert the component builder flow into a document-driven Section Builder](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5), [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Shared/support consumer | [live-section-preview.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/live-section-preview/live-section-preview.tsx) | shared-support-or-consumer | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Article Content | [ArticleContentSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/article-content/ArticleContentSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Article intro · Reading layout | [ArticleIntro.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/article-intro-reading-layout/ArticleIntro.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [BlogPageSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/BlogPageSection.tsx) | additional-mapping-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [BlogPageSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/BlogPageSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [BlogPost.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/BlogPost.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [BlogPostCover.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/BlogPostCover.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [JsonBlogPage.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/JsonBlogPage.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [Post.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/Post.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [PostPreview.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/PostPreview.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [Posts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/Posts.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Blog Post | [SectionPostsView.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/blog-post/SectionPostsView.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Gallery | [GalleryArtwork.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/gallery/GalleryArtwork.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Gallery | [GalleryCollection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/gallery/GalleryCollection.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Gallery | [GalleryEditorial.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/gallery/GalleryEditorial.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Gallery | [GalleryGridSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/gallery/GalleryGridSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Gallery | [GalleryGridSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/gallery/GalleryGridSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Gallery | [MasonryGridSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/gallery/MasonryGridSection.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Posts Grid | [PostsEditorial.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/posts-grid/PostsEditorial.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Posts Grid | [PostsGridSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/posts-grid/PostsGridSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Posts Grid | [PostsGridSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/posts-grid/PostsGridSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Showcase | [OliveEmberTableArtwork.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/showcase/OliveEmberTableArtwork.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Showcase | [ShowcaseSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/showcase/ShowcaseSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Showcase | [ShowcaseSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/showcase/ShowcaseSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Showcase | [ShowcaseTemplateGallery.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/showcase/ShowcaseTemplateGallery.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Social Feed | [InstagramSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/social-feed/instagram-section/InstagramSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Social Feed | [InstagramSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/social-feed/instagram-section/InstagramSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Social Feed | [PinterestSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/social-feed/pinterest-section/PinterestSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Social Feed | [PinterestSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/social-feed/pinterest-section/PinterestSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Video | [VideoSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/video/video-section/VideoSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Video | [VideoSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/video/video-section/VideoSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Video | [YouTubeSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/video/youtube-section/YouTubeSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-04 · 03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Video | [YouTubeSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/media-and-editorial/video/youtube-section/YouTubeSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Case Study | [CaseStudySection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/case-study/CaseStudySection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Downloads | [CVSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/downloads/cv-section/CVSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Downloads | [ResourceDownloads.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/downloads/resource-downloads/ResourceDownloads.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Education | [StudyEntry.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/education/StudyEntry.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Education | [EducationItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/education/education-section/EducationItem.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Education | [EducationSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/education/education-section/EducationSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Education | [StudiesSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/education/studies-section/StudiesSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Education | [StudiesSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/education/studies-section/StudiesSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Experience | [RoleEntry.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/experience/RoleEntry.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Experience | [ExperienceItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/experience/experience-section/ExperienceItem.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Experience | [ExperienceList.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/experience/experience-section/ExperienceList.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Experience | [ExperienceSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/experience/experience-section/ExperienceSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Experience | [WorkExperienceSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/experience/work-experience-section/WorkExperienceSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Experience | [WorkExperienceSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/experience/work-experience-section/WorkExperienceSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Languages | [LanguageItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/languages/LanguageItem.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Languages | [Languages.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/languages/Languages.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Project facts · Case study | [ProjectFacts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/project-facts-case-study/ProjectFacts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects | [ProjectsLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/ProjectsLayouts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects | [ProjectForm.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/project-section/ProjectForm.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects | [ProjectItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/project-section/ProjectItem.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects | [ProjectList.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/project-section/ProjectList.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects | [ProjectsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/project-section/ProjectsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects | [ProjectsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/projects-section/ProjectsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects | [ProjectsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/projects/projects-section/ProjectsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [SkillTile.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/SkillTile.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [SkillsRenderers.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/SkillsRenderers.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [CategoryCard.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/skills-section/CategoryCard.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [SkillCategoryItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/skills-section/SkillCategoryItem.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [SkillItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/skills-section/SkillItem.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [SkillSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/skills-section/SkillSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [skills-editor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/skills-section/skills-editor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [TechnicalSkillsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/technical-skills-section/TechnicalSkillsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Skills & Expertise | [TechnicalSkillsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/technical-skills-section/TechnicalSkillsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Timeline | [Milestone.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/timeline/Milestone.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Timeline | [TimelineLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/timeline/TimelineLayouts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Timeline | [TimelineSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/timeline/TimelineSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-03 · 03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Timeline | [TimelineSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/portfolio-and-resume/timeline/TimelineSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [PFG-134 · Render composed section documents with compatible readers and persistence validation](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995), [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Shared/support consumer | [renderers.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/renderers/renderers.tsx) | shared-support-or-consumer | Not verified |
| [PFG-130 · Extend SectionFrame and compose SectionHeader with SectionHeading](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b), [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Shared/support consumer | [section-content-frame.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/section/section-content-frame.tsx) | shared-support-or-consumer | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Features | [FeaturesSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/features/FeaturesSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Features | [FeaturesSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/features/FeaturesSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [OfferComparisonSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/OfferComparisonSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PlanCards.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlanCards.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PlanComparison.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlanComparison.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PlansSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlansSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PlansSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlansSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PriceTier.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PriceTier.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PricingLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PricingLayouts.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PricingSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PricingSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Pricing & Plans | [PricingSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PricingSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Services | [ServiceItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/services/ServiceItem.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Services | [ServicesEditorial.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/services/ServicesEditorial.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Services | [ServicesLayouts.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/services/ServicesLayouts.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Services | [ServicesSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/services/ServicesSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-01 · 03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Services | [ServicesSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/services-and-pricing/services/ServicesSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Accordion Section | [AccordionSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/accordion-section/AccordionSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Accordion Section | [AccordionSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/accordion-section/AccordionSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Accordion Section | [ChapterRow.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/accordion-section/ChapterRow.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Accordion Section | [Curriculum.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/accordion-section/Curriculum.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Custom Content | [CustomSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/custom-content/CustomSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Custom Content | [CustomSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/custom-content/CustomSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Custom Content | [ListRow.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/custom-content/ListRow.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Heading | [HeadingSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/heading/HeadingSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Heading | [HeadingSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/heading/HeadingSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Rich Text | [TextSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/rich-text/TextSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Rich Text | [TextSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/rich-text/TextSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Tabbed Section | [TabsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/tabbed-section/TabsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-00 · 03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Tabbed Section | [TabsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/structure-and-composition/tabbed-section/TabsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [PFG-134 · Render composed section documents with compatible readers and persistence validation](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995), [PFG-140 · Complete the PR #233 section migration and verify the Page Builder handoff](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Shared/support consumer | [configured-section.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/studio/configured-section.tsx) | shared-support-or-consumer | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Board Collection | [BoardCollectionSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/board-collection/BoardCollectionSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Calendar | [CalendarWeek.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/calendar/CalendarWeek.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Calendar | [ConnectionState.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/calendar/ConnectionState.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Calendar | [TaskDialog.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/calendar/TaskDialog.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Calendar | [WeeklyCalendar.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/calendar/WeeklyCalendar.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Dashboard Summary | [DashboardContent.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/dashboard-summary/DashboardContent.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Dashboard Summary | [DashboardSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/dashboard-summary/DashboardSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Dashboard Summary | [DashboardSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/dashboard-summary/DashboardSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Dashboard Summary | [MetricTile.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/dashboard-summary/MetricTile.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Dashboard Summary | [SectionDashboardView.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/dashboard-summary/SectionDashboardView.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Kanban Board | [KanbanBoardSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/kanban-board/KanbanBoardSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Notifications | [NotificationsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/notifications/NotificationsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Reminders | [RemindersSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/reminders/RemindersSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Task Planner | [DailyTasksSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/task-planner/DailyTasksSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Task Planner | [WeeklyPlannerSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/tasks-and-productivity/task-planner/WeeklyPlannerSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Clients | [ClientsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/clients/ClientsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Clients | [ClientsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/clients/ClientsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Credentials & Recognition | [AwardsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/AwardsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Credentials & Recognition | [AwardsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/AwardsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Credentials & Recognition | [CertificationsLayout.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/CertificationsLayout.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Referrals | [ReferralItem.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/referrals/ReferralItem.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Referrals | [ReferralSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/referrals/ReferralSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Reviews | [ReviewButton.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/reviews/ReviewButton.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Reviews | [ReviewSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/reviews/ReviewSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Stats | [StatsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/stats/StatsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Stats | [StatsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/stats/StatsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Testimonials | [TestimonialCards.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/testimonials/TestimonialCards.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Testimonials | [TestimonialsLayout.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/testimonials/TestimonialsLayout.tsx) | other-family-implementation-editor-or-helper | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Testimonials | [TestimonialsSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/testimonials/TestimonialsSection.tsx) | catalog-master-source | Not verified |
| [SEC-CC-11 · 03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Testimonials | [TestimonialsSectionEditor.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/d940422f0ab7485ef046df422ce9f1a57ee58cb9/packages/ui/src/sections/trust-and-social-proof/testimonials/TestimonialsSectionEditor.tsx) | other-family-implementation-editor-or-helper | Not verified |

## Removed implementation lineage

Matching replacement filenames are candidates, not verified equivalence. Confirm retirement, exports, saved renderer aliases and affected callers.

| Owner | Removed source | Candidate replacement | Evidence |
| --- | --- | --- | --- |
| [SEC-CC-14 · 03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | [packages/ui_old/src/sections/assistant-conversation/AssistantConversation.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/assistant-conversation/AssistantConversation.tsx) | `packages/ui_old/src/sections/assistant-and-chat/assistant-conversation/AssistantConversation.tsx` | Not verified |
| [SEC-CC-09 · 03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [packages/ui_old/src/sections/collection-grid-section/CollectionGridSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/collection-grid-section/CollectionGridSection.tsx) | `packages/ui_old/src/sections/commerce-and-catalogs/collection-grid/CollectionGridSection.tsx` | Not verified |
| [SEC-CC-10 · 03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | [packages/ui_old/src/sections/event-detail-section/EventDetailSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/event-detail-section/EventDetailSection.tsx) | `packages/ui_old/src/sections/events-and-booking/event-detail/EventDetailSection.tsx` | Not verified |
| [SEC-CC-07 · 03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | [packages/ui_old/src/sections/how-to-section/StepList.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/how-to-section/StepList.tsx) | `packages/ui_old/src/sections/help-and-reference/how-to/StepList.tsx` | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | [packages/ui_old/src/sections/job-tracker/JobTracker.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/job-tracker/JobTracker.tsx) | `packages/ui_old/src/sections/jobs-and-career/job-tracker/JobTracker.tsx` | Not verified |
| [SEC-CC-08 · 03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [packages/ui_old/src/sections/productivity-sections/BoardCollectionSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/productivity-sections/BoardCollectionSection.tsx) | `packages/ui_old/src/sections/tasks-and-productivity/board-collection/BoardCollectionSection.tsx` | Not verified |
| [SEC-CC-13 · 03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | [packages/ui_old/src/sections/role-overview/RoleOverview.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/role-overview/RoleOverview.tsx) | `packages/ui_old/src/sections/jobs-and-career/role-overview/RoleOverview.tsx` | Not verified |
| [SEC-CC-02 · 03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | [packages/ui_old/src/sections/team-section/TeamSection.tsx](https://github.com/yusufyilmz/devhub-showcase/blob/a33ccfe5437571806ff13a9ce8904a226191031d/packages/ui/src/sections/team-section/TeamSection.tsx) | `packages/ui_old/src/sections/introduction-and-identity/team/TeamSection.tsx` | Not verified |
