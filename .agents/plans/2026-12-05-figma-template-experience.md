# MyDevStudio template experience

> **Current ownership (2026-12-06, user handoff).** Claude Sonnet owns design creation, refinement, technical review and engineering handoff, superseding earlier assignments. Approvals and deferred foundations are unchanged. See the [lead handoff](2026-12-05-figma-lead-handoff.md).

Date: 2026-12-05. Status: proposed execution plan; no production readiness implied.

Owner: GPT Work leads final design, catalog UX, content and source parity. Sonnet explores assigned flagship identities, artwork and distinctive compositions; Opus independently accepts technical quality. Templates are the first priority, creation the second, and remaining editor/app gaps the third. Read [the program plan](2026-12-05-figma-templates-create-program.md) and [the creation plan](2026-12-05-figma-create-onboarding.md) together with this document. Preserve existing plan progress and completed boards.

Source snapshots and inspection limits are recorded in [the evidence ledger](../../docs/references/figma-next/2026-12-05-source-evidence.md). This handoff plans future execution; it does not request code or Figma changes during this planning pass.

## Outcome and boundaries

Help a visitor recognize a useful starting point, inspect a convincing website, and turn it into an editable private draft without repeating choices. Deliver both the template product experience and complete starter compositions. A catalog of attractive thumbnails without usable pages does not meet this goal.

Reuse existing components, sections, icons, layouts, themes, and semantic tokens. Preserve the implemented MyDevStudio header, footer, and Studio Chat. Customer websites keep their own branding and footer, as explicitly required by [PFG-011](https://app.notion.com/p/42831f7bdb568116a151ddb00b2bc5e0). Do not insert platform navigation or the platform footer into their published content. Homepage revisions use existing components.

Background effects, shadow normalization, and the serif-font decision remain deferred to the effects/foundations plan. Do not create replacement primitives or raw style overrides to hide those gaps. Retain the approved editorial font direction in Figma and record unresolved code parity rather than silently choosing a different font.

## Inspected baseline

The current [P3 template picker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=433-4809) and [P4 template library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=436-5310) each show six text-only cards with Preview and Use actions. Their mobile boards are `433:4923` and `436:5423`. The screenshots inspected for this plan do not contain visual template thumbnails. The inspected Figma page listing has no separate Templates page. These are starting points to preserve, not proof that the template experience is finished.

Compare existing GPT/Opus/Sonnet versions before choosing a baseline. Actual website previews must replace unrelated Atlas/Orbit/Signal/Form placeholder imagery; preserve truthful sample disclosures. Existing public directions include [Fieldnotes/blog](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=432-3747), [Wild Grove/shop](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=432-4163), and [Mellow/services](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=432-4661). Their desktop Opus copies are `469:9782`, `469:10128`, and `469:10540`. PFG-011 requires visibly different compositions, independent customer branding, and honest sample interactions. Promote these directions into the template experience; do not describe them as newly invented designs.

The inspected [template service](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/services/pageforge/templates.ts) and [block starters](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/services/pageforge/block-templates.ts) contain 23 starter records. Group them into 18 browsing families below. Source definitions do not establish Figma completion, renderer parity, or production verification.

## Catalog and expansion

| Browsing family           | Existing starter IDs                             |
| ------------------------- | ------------------------------------------------ |
| Portfolio                 | `portfolio`                                      |
| Career and résumé         | `personal-resume`                                |
| Agency and studio         | `agency`                                         |
| Local services            | `local-service`                                  |
| SaaS and product          | `saas-landing`, `saas-minimal`, `product-launch` |
| Mobile app                | `app-launch`                                     |
| Coming soon               | `coming-soon`                                    |
| Photography               | `photographer`, `photo-gallery`                  |
| Link in bio               | `links-creator`, `links-business`, `links-music` |
| Restaurant and menu       | `restaurant-menu`                                |
| Personal trainer          | `trainer`                                        |
| Course and coaching       | `course`                                         |
| Showroom                  | `showroom`                                       |
| Property agency           | `emlakci`                                        |
| Event and conference      | `conference`                                     |
| Event services            | `service-event`                                  |
| Community and fan archive | `fan-page`                                       |
| Simple starter            | `studio-starter`                                 |

Preserve IDs and version keys. Present Classic/Minimal or Creator/Business/Music as meaningful variants within a family. A different palette alone is not another template. Do not rename internal starter IDs to match marketing labels.

The first design wave contains six flagships: **Portfolio, Olive restaurant, Fieldnotes, Wild Grove, Mellow, and product/SaaS**. Together they exercise editorial, commerce, service, photographic, menu, and product composition. Use existing approved boards and sections. Verify each visual direction's registry mapping before describing it as applicable. In particular, a `showroom` starter is not automatically equivalent to Wild Grove's shop behavior, and `agency` is not proof of Mellow parity.

Then cover all 18 existing families and promote Writer/Publication from Fieldnotes into the catalog. If its registry entry is missing, record a registry addition; its visual direction already exists. Add three genuinely new families:

| Proposed family | Useful pages and distinct purpose |
| --- | --- |
| Research and academic | Overview, Publications, Projects, Teaching, Contact; prioritize readable credentials and research outputs. |
| Open-source project | Overview, Get started, Releases, Contributors; explain adoption and contribution using existing content sections and external documentation where appropriate. |
| Cause and nonprofit | Mission, Programs, Stories, Get involved; explain participation with clearly identified sample content and external donation/volunteer destinations. |

These additions are composition proposals. They do not authorize a documentation platform, payments backend, or membership system. Private planning, job-search, and fitness workspace starters belong after their app pages are ready; personal data stays private and starts empty.

## Six product surfaces

| Surface | Required design |
| --- | --- |
| Library | Visual previews, search, a small category filter set, template variants, page count, and a quiet blank-start action. Restore filters and scroll when returning. |
| Details | Intended use, included pages, optional pages/apps, example content, capability notes, Preview and Use. Avoid a wall of settings. |
| Full preview | Navigate real included pages, switch desktop/mobile and existing themes, and retain selections. Distinguish sample controls from working services. |
| Create picker | Reuse the same catalog and selection model inside creation; do not maintain a second unrelated set of cards. |
| Add-page picker | Choose one page composition within the current site; clearly distinguish adding a page from applying a whole site starter. |
| Saved library | Separate bookmarks from reusable templates saved from the user's work. Empty, renamed, unavailable-version, and missing-asset states are required. |

Use real rendered compositions for thumbnails, with matching content in the full preview. Text labels supplement the image rather than substitute for it. Category filters should reflect user goals and the available catalog. Recommendations may explain a match such as “Includes projects and a résumé”; do not invent popularity figures.

Separate preview audiences. Public catalog previews use approved fictional sample content only. Saved user templates remain authenticated and owner-scoped; private draft previews require authorization. The inspected `apps/my-dev-studio/app/studio/sites/templates/page.tsx` calls `requirePageForgeBuilder()`, so public catalog browsing is proposed route/access work. Do not weaken that existing protected route to implement public discovery. Preserve the selected safe catalog ID/version through sign-in, without putting private content in the URL.

Template details can be a desktop panel and a mobile page if that makes comparison easier. Browser Back must restore the prior selection. Use semantic buttons and links, keyboard-operable filters, visible focus, and clear close/back actions. Avoid putting a second scrollbar around the entire mobile preview.

## Reusable page compositions

A site template contains coordinated pages, navigation, section references, and layout choices. A page template is one composition. A layout arranges a page; a theme changes its existing visual configuration. An app page adds a supported data capability. Keep these concepts understandable in copy and separate in the underlying inventory.

Produce these page-starter compositions from actual section masters, prioritizing those needed by the six flagships:

| Page starter | Composition and key state |
| --- | --- |
| About/profile | Introduction, biography, experience/team, contact; missing portrait remains intentional. |
| Work/case study | Overview, challenge, process, media, outcome, next project; no fabricated client results. |
| Article index/detail | Categories and story cards; readable article, author, related stories; empty category and long title. |
| Services/detail | Numbered offerings, process, proof, FAQ, inquiry; no claim that inquiry books a service. |
| Contact/inquiry | Contact routes and supported form composition; validation, submitting, success, failure. |
| Restaurant menu | Categories, items, prices, dietary labels, opening information; unavailable item and missing price. |
| Gallery/collection | Media or item grid, captions, detail navigation; empty collection and missing media. |
| Product detail | Media, description, variants where supported, sample bag behavior or external purchase destination. |
| Property listing/detail | Listing cards and factual details; empty results and viewing request, without reservation claims. |
| Course/event | Outcomes or agenda, instructors/speakers, dates, venue, external enrollment/RSVP; unavailable dates. |
| Resources/publications | Searchable or categorized references using supported list sections; long citations and empty results. |
| Résumé | Experience, education, skills, projects, contact; printable/readable hierarchy without a new export promise. |

These are proposed compositions, not new schema kinds. Record the actual component and section IDs used. If a necessary section is absent, mark the gap and use a supported alternative instead of fabricating implementation support.

## Creation and application contract

Follow the companion creation plan: **two setup views, then the editor outcome**. Choose a starting point; make it yours; enter the editable draft. Method switching and catalog browsing are states of the same first view, without an intermediate Continue screen. A preselected template skips reselection. Blank start has a one-action shortcut after entering a title. Layout selection, app installation, and AI are optional. First publication must resolve and confirm a valid public destination; reuse an existing claimed address. Address selection is deferred during drafting and needs the template/AI code changes identified in the companion plan.

The [template service](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/services/pageforge/templates.ts) supports versioned keys, a selected subset of pages, a homepage, fresh IDs, and removing CTAs to omitted pages. Show a sensible default page set and an optional “Choose pages” disclosure. Keep the homepage valid when a page is removed. Preserve title, choices, and theme through Back, preview, and recoverable errors.

The [apply actions](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/app/studio/sites/actions.ts) and [draft repository](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/repositories/pageforge/drafts.ts) are the implementation reference. Recheck their current behavior before coding. Do not hardcode plan capacity in the design. PFG-011 requires preview to consume no capacity and an invalid or above-limit apply to leave no partial documents. Show capacity errors with retained selections and a way to reduce the page set where supported.

Applying creates independent editable private drafts. It does not publish. Existing-site application must distinguish adding pages from replacing structure; destructive replacement is outside this initial flow. Saved templates must not copy connected credentials, billing, private app data, or another owner's handle. Handle review and explicit publishing occur later.

AI remains available as “Help me choose,” “Draft this content,” or a local improvement action. All actions have a manual path. Suggestions use supported sections, remain editable, and can be dismissed or undone. Do not redesign Studio Chat or let a local edit regenerate the entire site.

## Visual and interaction quality

Fieldnotes, Wild Grove, and Mellow must differ in hierarchy, composition, imagery, rhythm, and content structure. Respect their existing customer identity while binding available semantic tokens. Record missing token or renderer support rather than adding raw-color exceptions. Fieldnotes' serif parity remains a deferred dependency.

Design 1440 desktop and 375 mobile for every flagship. Also inspect the 320, 390, and 768 widths required by PFG-011 during implementation verification. Review Light/Dark and representative existing palette changes. Include long English/Turkish titles, small screens, keyboard navigation, loading, no results, unavailable preview, missing media, and apply failure. Do not require screenshots of every theme permutation if the same shared component is unchanged; investigate any actual contrast failure.

Sample newsletter, inquiry, bag, booking, checkout, and viewing interactions must say what they do. A nontransactional bag can demonstrate selection without pretending payment succeeds. Never insert invented testimonials, usage metrics, or charity impact as factual proof.

## Figma organization and handoff

When execution begins, create a separate Templates page after checking again for an existing destination. Preserve all original boards and Opus copies. Organize catalog surfaces, flagship websites, remaining families, page starters, and state coverage into named sections. Keep each family together with versions stacked vertically. Link each review copy to its original node.

GPT Work owns final composition, content, interaction design, and source mapping. Sonnet supplies bounded creative explorations when useful; GPT chooses or integrates the strongest direction rather than demanding a second version. Opus verifies rendered pages, selection journey, sample behavior, responsive quality, library integrity and Code Connect. Only one agent edits a family at a time. Use evidence-based statuses: proposed, drafted, reviewed, mapped, and verified. Do not equate any single status with production readiness.

## Completion evidence

For each completed family, record original/review node IDs, screenshots of full desktop/mobile pages, source starter ID and version or an explicit missing mapping, included page keys, homepage, section/component references, theme bindings, sample-interaction behavior, and unresolved dependencies. For the six surfaces, record keyboard and error-state coverage and the template-to-editor handoff.

Implementation owners must report the commands actually run and observed results for subset/homepage validity, fresh references, capacity rollback, retry behavior, private draft creation, and sample-content review. Existing historical test notes are not new execution evidence. Design approval, source mapping, and runtime verification remain separate facts.

Planning validation performed: parsed the companion proposal JSON; confirmed 23 distinct source IDs across 18 families, three proposed new families, six flagships, six product surfaces, and 17 page-starter compositions; checked this document has one final execution checklist. Application tests, new Figma designs, and deployment verification: **Not run**. All execution tasks remain unchecked.

## Current Figma evidence

- **Olive & Ember.** Kept the Lead artwork and Copper appearance. The homepage actions link to the existing StudioButton masters. Full Menu reuses the native Menu composition. The optional page reuses the hearth artwork and uses familiar buttons. Source `restaurant-menu@1` has Home and Menu; Private dining is a proposed additional page and its sample link implies no booking integration. Home [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=539-904) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=539-1135). Full Menu [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-20297) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-20449). Optional Private dining [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-20599) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-20679).
- **Alex Rivera.** Reuses the existing résumé timeline content from this family and links Contact to the existing About/Contact composition. The `portfolio@1` registry contains Home and Contact. The four-board design still needs engineering mapping and source content reconciliation. New résumé [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=566-1514) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=566-1567) beside the existing Home, Case study, and About/Contact.
- **Fieldnotes.** Reuses the earlier editorial art and contents list. A linked StudioButton opens the existing featured article. Writer/Publication still needs a catalog registry entry. The remaining editorial items are sample content. New article index [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=566-951) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=566-1131), existing article [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-1398) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-1531).
- **Wild Grove.** Retains the original product artwork. The featured item opens its real Figma detail; other items are labeled as sample content. Checkout is a design sample. The existing `showroom` starter is a separate source mapping. New collection [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=566-1310) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=566-1415), existing Wobble cup detail [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-1663) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-1776).
- **Mellow.** Existing three-page set retained. The `agency` starter's mapping and the inquiry behavior remain open. Existing Home [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=540-898) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=540-987), Case study [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-1883) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-1947), Inquiry [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-2007) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-2062).
- **Tallyboard.** Existing dark product and artwork retained. Replaced the homepage's customer-facing button frames with existing StudioButton instances. The `saas-landing` fixture represents a different sample product and still needs an exact page-set and content decision. Home [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=540-1073) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=540-1223), Pricing [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-2113) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=556-2176).

Rendered the four new inner pages at 1440 and 375, and inspected matching before/after screenshots for both Olive & Ember and Tallyboard homepages. Verified all 15 homepage action instances resolve to master variants `118:864` and `118:936`; checked editable preview contents, Figma node destinations, and representative Copper, Dark, Sand, Emerald, and White examples. The [Templates destination](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=527-314) contains the Lead boards and earlier explorations. Stable original family IDs were retained.

Preview links are clickable design references. Figma Presentation playback, general search/filter state, wider mode and viewport coverage, inherited styles on the remaining custom sections, and runtime parity require further checks. In particular, the starter model needs explicit versioned page keys and compatible home/navigation settings for each expanded family.

### Completion batch, 2026-12-06

- **Page sets follow source.** Added the missing starter pages at 1440 / 375: Simple About `583:939` / `583:964`, Trainer Programs `583:989` / `583:1048`, Community Archive `583:1103` / `583:1393`, Showroom Collections `583:1683` / `583:1743`, Property Listings `583:1803` / `583:1931`, Event Services `583:2055` / `583:2100`, Link-in-bio Photos `583:2145` / `583:2286`, Agency Work `583:2427` / `583:2544` and Contact `583:2661` / `583:2695`, Service detail page starter `583:2729` / `583:2778`.
- **Library counts** `553:38609` / `553:42790` now state source or designed page sets. Course, conference, local service, résumé, app, coming-soon and photographer ship one page. Research, Open source and Nonprofit are marked proposed, one page, with no registry entry.
- **Add a page** `554:1772` offers 17 page starters (added Case study, Article detail, Service detail, Product collection, Course). The 375 board `554:2903` shows a subset.
- **States** `583:3212`: loading, empty search, restored filters, free preview, capacity, failed apply, missing media, unavailable version.
- **Components.** 63 hand-built button frames in flagship homepages and inner pages are now `StudioButton` instances (`118:1103`) with size and outline overrides; six inverted buttons on colour bands remain frames. Section bodies are still custom layers: hero art compositions, menu price rows, product grid, case-study index, bento and pricing need renderer or section-master mapping before implementation.

## Execution checklist

- [ ] **T1.1** Reinspect current boards, original/review relationships, and template registry; preserve all completed work.
- [x] **T1.2** Map the 23 source records to the 18 families and record every visual/registry gap.
- [ ] **T1.3** Reconcile PFG-011 and approved Fieldnotes/Wild Grove/Mellow directions with source capabilities.
- [x] **T1.4** Create or reuse the separate Templates destination before designing, preserving originals and recording source/review relationships.
- [ ] **T2.1** Design the visual library and details surfaces with search, filters, and restored navigation state.
- [ ] **T2.2** Design full preview and shared Create selection, preserving preselected templates.
- [x] **T2.3** Design Add-page and Saved-library surfaces, distinguishing bookmarks and saved templates.
- [ ] **T3.1** Complete Portfolio, Olive restaurant, and product/SaaS flagship compositions.
- [ ] **T3.2** Complete Fieldnotes, Wild Grove, and Mellow using existing approved directions and independent branding.
- [ ] **T3.3** Review all six flagships on desktop/mobile, with actual included pages and honest sample controls.
- [ ] **T4.1** Complete coverage of all 18 existing families, grouping meaningful variants without renaming source IDs.
- [ ] **T4.2** Promote Writer/Publication from Fieldnotes; add a registry task only if its mapping is missing.
- [ ] **T4.3** Design Research/Academic, Open-source Project, and Cause/Nonprofit from existing library sections.
- [ ] **T4.4** Compose the page starters and document their real component/section mappings and unsupported gaps.
- [ ] **T5.1** Connect template selection to two setup views and the editor; preserve the blank shortcut, optional AI/apps/layout, and address setup at publication.
- [ ] **T5.2** Design page subsets, homepage changes, capacity errors, retry, and retained selections.
- [ ] **T5.3** Verify private independent drafts, fresh references, zero-capacity preview, and atomic invalid/over-limit behavior during implementation.
- [ ] **T6.1** Check Light/Dark, representative palettes, long copy, required widths, keyboard flow, and empty/error states.
- [ ] **T6.2** Record foundation dependencies without editing deferred effects, shadows, or the serif decision.
- [ ] **T7.1** Verify the final Templates organization and original/review links, with each family's versions stacked vertically.
- [ ] **T7.2** Attach completion evidence and actual checks; update statuses without a production-ready claim.
