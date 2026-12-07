# MyDevStudio — final Figma review and reconciliation

**Date:** 2026-12-07. **Status:** Initial read-only review recorded. Proposed polish and design work await user selection. Authenticated browser and remaining visual acceptance are open.

**Goal:** Bring the five product-design pages into agreement with the final shared UI library, preserve the approved visual identity, and produce one actionable, evidence-backed review of every section, page, app page, website template and app template.

**Canonical destination:** `.agents/plans/2026-12-07-figma-final-review-plan.md`.

**Repository baseline:** [`main` at `5cfa8f6532de65c9e20d56d117a791d250241da4`](https://github.com/yusufyilmz/devhub-showcase/commit/5cfa8f6532de65c9e20d56d117a791d250241da4). The remote versions of all 14 superseded documents were read during consolidation. The local checkout and any uncommitted changes were not accessible. Reconfirm current repository and Figma state when starting.

**Figma:** [MyDevStudio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio). The December 7 Sections expansion is the starting point, not an instruction to rebuild it. The consolidation-era audit stopped at the tool rate limit. The current live review and remaining checks are recorded in [the evidence ledger](2026-12-07-figma-final-review-evidence.md).

## 1. Scope and canonical destinations

| Workstream | Figma page | Review outcome |
| --- | --- | --- |
| A | [MyDevStudio Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464) | Reconcile existing and extracted sections with the final UI masters; verify authorability, variants and responsive states. |
| B | [MyDevStudio Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=103-314) | Review public platform/customer pages and the Studio creation, editing and publishing journeys. |
| C | [MyDevStudio App Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=741-57941) | Review the physically placed template discovery, details, preview, Add a page, Saved and state specimens. Review Studio/account workflows on Pages and site-app management contexts on Template App Pages. |
| D | [MyDevStudio Template Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=527-314) | Review website starters, actual page compositions, inner pages and preview/catalog fidelity. |
| E | [MyDevStudio Template App Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=753-10874) | Review composable app-page starters, private/public variants, and reusable functional sections. |
| Reference only | [MyDevStudio UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794) | Final shared component and semantic variable baseline; no unapproved master changes. |

The current Figma root confirmed the five page IDs above. App Pages is the physical destination for template discovery and supporting specimens. Template App Pages contains all 21 P5 boards, including site-app management states. Keep the 43 other V12 boards on Pages and cross-link contextual specimens.

The five workstreams are **physical Figma page scopes**, not five independent product registries. A screen represented in multiple places has one canonical design and linked contextual specimens. Record the canonical page/node, references and responsible owner. Review each active top-level frame and component family; archive/history/vendor nodes are not active deliverables unless explicitly selected.

## 2. Source of truth and execution rules

Read [repository instructions](../../AGENTS.md), applicable scoped `AGENTS.md`, [design conventions](../../DESIGN.md), [design director](../skills/mydevstudio-design-director/SKILL.md), [execution modes](../skills/mydevstudio-design-director/workflows/execution-modes.md), [product direction](../skills/mydevstudio-product-direction/SKILL.md), [section development](../skills/mydevstudio-sections/SKILL.md), and [UI development](../skills/developing-ui-package/SKILL.md). Use bounded repository lookup for additional references. Follow the current repository, not obsolete instructions embedded in historic plans.

- **Design truth:** current approved compositions, the final UI masters, semantic variables, existing text/effect styles and explicit user decisions. Older Sonnet, Opus and GPT proposals are comparison evidence, not automatic replacements.
- **Behavior truth:** current source exports, schemas, registry, route/service contracts, Notion requirements, Storybook and actual runtime evidence. V12 supplies flow and content intent, not proof of implementation or a pixel-perfect mandate.
- **Mode:** start in `review` (read-only). Return Keep / Improve / Proposed / Blocked decisions. Switch to `polish` only for an explicitly authorized batch, with matched before/after screenshots. Use `design` only for an explicitly approved missing composition or new layout. No wholesale redesign.
- **Safety:** preserve component IDs, bindings, existing property APIs, nested instances, approved layouts, user choices and unrelated pages. Capture a recoverable baseline before substantial edits; inspect downstream consumers. Never detach to simplify a review. Revert only your own defective change, not the file globally.
- **UI reuse:** reuse genuine instances of the latest Button/StudioButton, Card/CardGroup, Dialog, Input/TextField/Textarea, Tabs, Calendar, Timeline, FolderStack, WorkMedia/ItemMedia, ChatWindow, Header/Footer, data-table, feedback and existing icon/layout masters. Inspect actual variant/property contracts. Do not substitute generic cards for editorial layouts. If nested property forwarding cannot be made safe, retain existing editability and log the dependency.
- **Figma craftsmanship:** editable native text, appropriate Auto Layout, sensible hug/fill/min/max, responsive reflow, stable named layers, meaningful properties and correct instances. Intentional artwork may use local vector/illustration structure; it is not an excuse to hard-code interface colors or duplicate a shared control.
- **Tooling:** use official Figma skills appropriate to the operation, including `figma-use` for native access. For visual edits use `figma-generate-design`, and `figma-generate-library` for reusable masters. Respect tool access/rate limits. Never spend paid design/image credits without approval.
- **Separation:** Figma review is not React implementation, Storybook verification, Code Connect publication, a feature release or Notion status update. The separate [UI, React and Code Connect execution plan](2026-12-07-figma-library-react-code-connect.md) owns shared-code and mapping work. Use it as a dependency, not a second checklist for these pages. Do not change global foundations or package exports in this review.

Keep the original Services pilot, approved portfolio/editorial identity, customer branding, selected home composition and approved Fitness direction. Do not automatically start another round of Sonnet vs. Opus vs. GPT redesigns.

## 3. Agent coordination

One coordinator maintains this document, the inventory and the checklist. Assign one owner per physical page (or non-overlapping family batch). A second agent may perform independent read-only review; model brand is not an ownership requirement. Preserve the December 6 handoff's approved design decisions; the user may select different reviewers for this new pass.

| Role | Responsibility |
| --- | --- |
| Coordinator | Lock current page/master inventory and dependency versions, select canonical specimens, resolve duplicate findings and track approval. |
| A · Section reviewer | Verify section families, renderer/layout contracts, native component quality and section-level states. |
| B · Page reviewer | Review platform/public pages and page creation/editor/publishing flow. |
| C · App reviewer | Review Studio/account/connected application journeys and app shell consistency. |
| D · Website template reviewer | Review starter identity, actual pages, catalog previews and section composition. |
| E · App template reviewer | Review composable app starters and owner/visitor/publication boundaries. |
| Independent QA | Verify evidence and regressions on selected specimens; reject unsupported parity claims. |

**Order:** lock shared UI and capture baseline → A reviews shared sections → B/C/D/E review consumers (read-only work can run concurrently) → coordinator deduplicates fixes → approve scoped polish batches → review cross-page journeys and obtain user decision. Templates remain the priority for customer-facing content; Create and editor/app gaps follow the original program priorities. Do not let a parallel agent change a shared dependency mid-review. Record blocked families rather than waiting on another agent or editing its scope.

### Common per-item review record

Use one row per family or screen ID in the plan's completion evidence; expand only when findings require detail. Include: workstream, canonical Figma node/link, source or registry ID, selected composition, linked UI masters, actual variants/states, inspected width/theme, screenshot or tool evidence, design verdict, native structure verdict, source/runtime status, priority, owner, next action. Use `Keep`, `Improve`, `Proposed`, `Blocked`; technical/runtime status is separate (`Verified`, `Partial`, `Not verified`, `Not applicable`). Never mark an entire family complete from its mere presence, a previous checkbox, or a single structural read.

## 4. A — Sections review

### Full visual pass

All 108 active boards in 15 live Sections categories were rendered and reviewed in Figma. The outcome was 68 Keep, 38 Improve and two blocked for desktop visual acceptance. Skills and Languages were reviewed at 768/375 and do not have a 1440 specimen in their active sets. The [Sections evidence](2026-12-07-figma-final-review-evidence.md#a--sections) records each board's verdict, actual widths and states, priority findings, source boundary and focused links.

An independent native scan identified 171 inner frames with the explicit Light mode across 56 active boards. Experience and YouTube reproduced the reset in matched Dark/Cyan renders. Fixes need separate approval and scoped consumer verification. Full interaction, unmatched theme variants and runtime remain separate gates.

### Approved Sections polish

The requested batch covers theme inheritance, the named contrast failures, responsive actions, Pricing labels and the New/Edit Task fields. See the [implementation evidence](2026-12-07-figma-final-review-evidence.md#approved-sections-polish) for applied changes, scoped consumer checks and outstanding work.

### Current baseline and protected work

The December 7 native audit reported **15 categories, 119 component families, 402 components/variants and 1,429 linked instances**. The audited scopes contained zero missing or archived master references, top-level overlaps, component-set variant overlaps or out-of-bounds groups. These counts describe the active Figma page, not 119 shipped section schemas. Recount live before editing; do not treat structural success as visual, runtime or Code Connect approval.

| Category | Review coverage |
| --- | --- |
| 00 Foundations | SectionHeading, SectionFrame, Background and theme-review specimens. |
| 01 Services | Existing Services pilot; editorial, packages and index layouts; supported renderers. |
| 02 Identity and text | About Hero, About, Hero, Heading, Profile, Team, Text, Legal Text, Table of Contents, Quickstart. |
| 03 Portfolio | About Me, CV Download, Education, Experience, Portfolio Projects, Referrals, Reviews, Skills, Summary, Languages. |
| 04 Media and editorial | Showcase, Video, YouTube, Instagram, Pinterest, Blog Page, Posts Grid, Clients, Awards, Gallery Grid, Case Study, Article Content. |
| 05 Offers and conversion | CTA, Pricing, Plans, Shop Items, Menu, Contact Form, Contact Info, Newsletter, Calendar Link; Map via real LocationMap where applicable. |
| 06 Work and structured data | Careers, Dashboard, How To, Property, Social Links, Studies, Technical Skills, Work Experience, Timeline, FAQ. |
| 07 Interactive sections | Accordion, Tabs, Features, Stats, Testimonials, Projects, Custom. |
| 08 Boards and scheduling | Board/card/column/comment states, connection/task dialog states, Published Events, Weekly Calendar, Board Collection, Kanban Board. |
| 09 Commerce and collections | Product Detail, Collection Grid, Announcement Ticker. |
| 10 Education and events | Schedule/agenda, weekly sessions; curriculum layout of Accordion. |
| 11 Tasks and productivity | Daily Tasks, Weekly Planner. |
| 12 Fitness and nutrition | Fitness Metrics, Fitness Agenda, Fitness Week, Workout, Meal, Reminders. |
| 13 Jobs and career | Job Tracker, Public Job Listings. |
| 14 Assistant and chat | Assistant Conversation, owner and visitor variants. |

The old inventory tracked 48 authorable registry families and ten built-in/preview areas. Rebuild the denominator from [the actual metadata](../../packages/config/src/sections/authorable-sections.ts), PageForge schemas, section renderers and editor exports. Distinguish authorable sections, built-in portfolio previews, shared support masters, alternate layouts, and proposals. Map by real section ID, not just display name. Preserve Map as a real component dependency; do not draw a fake map or resurrect a rejected placeholder.

### Priority findings from the latest pass

| Priority | Finding | Action and acceptance |
| --- | --- | --- |
| High | Theme inheritance | [Theme review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1026-57462) has 15 linked specimens in Light/Dark/Cyan. Experience and YouTube retained Light surfaces internally. Trace explicit mode overrides and fixed paint/effect bindings; preserve intentional artwork palettes. Re-render actual linked Light/Dark/Cyan instances and check contrast. |
| High | Section property integrity | CTA, Calendar Link and Tabs still use local controls because replacing them failed to preserve editable parent labels. Test safe property exposure/forwarding on a disposable instance. Reconcile only if label, variant and existing overrides survive; otherwise keep and report the gap. |
| High | New functional section contracts | Verify shared Calendar, Dialog, Alert, Spinner, Board/Card/Column, ChatWindow, form controls and private/public labels. Check loading/empty/error/disabled/permission states; identify missing renderer support as proposal. |
| High | External media | Inspect YouTube consent before embed, external original links, Instagram/Pinterest artwork, image error and no tracking prior to consent. Check shared WorkMedia/ItemMedia integration without losing media metadata or heading/item props. |
| Medium | FolderStack alternative | [Experience alternative](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1026-57437) is a proposal beside the approved role dossier. Check desktop/mobile tabs, readable title/date, reset and focus/selection states. Do not replace original without approval. |
| Medium | Tablet specimens | Eight 768 variants were added (Careers, Dashboard, How To, Property, Social Links, Studies, Technical Skills, Work Experience). Verify reflow, proportions, bounds, background height and long labels, not just widened mobile frames. |
| Medium | Technical cleanup regression | Verify SectionFrame's repaired 3×3 grid, 21 archived redundant layers, 108 normalized layer names, Timeline markers/connectors and shared Pricing buttons. Original archive: [pre-reconciliation](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-30705). Do not remove archive or rename master properties. |

### Extracted layout reconciliation

Check these as extensions to existing types wherever compatible, not as compulsory separate renderers: Hero (split/editorial/photography/countdown), Projects (featured/asymmetric/case index), Social Links (creator/business/music), Services (numbered/packages/index), Gallery Grid (mosaic/collection), Accordion (numbered curriculum), Timeline (publications/releases), Contact Info (hours/location/booking), Posts Grid (featured/filtered/index), Property (search/listings/detail where supported), Team (speakers/contributors), Pricing (tickets/programmes/packages), Showcase (Different worlds), Schedule (weekly sessions). Review Case Study, Article Content, Product Detail, Collection Grid and Ticker as section proposals until schema support is confirmed. Use shared instances where a genuine exact composition is repeated; preserve customer palette and artwork.

**Acceptance:** every active family is classified and reviewed; user-approved designs remain unchanged unless a defect is authorized for repair; unresolved source contracts become specific handoff findings. No broken links, duplicate masters masquerading as renderers, unsafe theme overrides or loss of text/variant editability. Test representative renderer layouts, real states and responsive modes; do not create an exhaustive Cartesian variant matrix.

## 5. B and C — Pages and App Pages review

### Coverage inventory: V12 plus current additions

The previous plans covered 64 distinct V12 screen IDs. Reconcile this list with the current five Figma pages; additional current frames are in scope. Use `MyDevStudio-Mockups-V12(1).html?screen=<id>` as an optional local reference only if available. Preserve existing screen/node links, and map moved screens to their current owner instead of duplicating them.

| Historic group | Screen IDs (baseline, not current page assignment) |
| --- | --- |
| P1 Marketing/access · 5 | `home`, `home-tr`, `examples`, `login`, `private` |
| P2 Customer websites · 14 | `site-home`, `about`, `about-tr`, `pricing`, `menu`, `product`, `collection`, `collection-item`, `portfolio`, `blog-home`, `ecommerce-home`, `services-home`, `cv`, `visitor-chat` |
| P3 Studio/create · 9 | `studio`, `sites`, `site-studio`, `create`, `create-apps`, `template`, `layout`, `sections`, `handle` |
| P4 Editor/publish · 14 | `editor`, `preview`, `visibility`, `release`, `settings`, `translations`, `domains`, `collections`, `template-library`, `import`, `pageforge-ai`, `portfolio-editor`, `cv-editor`, `homepage-choice` |
| P5 Site app pages · 21 | `site-app-library`, `site-app-settings`, `site-tasks`, `site-tasks-week`, `site-fitness`, `site-fitness-week`, `site-workout`, `site-meal`, `site-reminders`, `site-fitness-demo`, `site-calendar`, `site-calendar-draft`, `site-calendar-visitor`, `site-calendar-review`, `site-calendar-published`, `site-app-draft`, `site-boards`, `site-board`, `site-access`, `site-assistant`, `site-jobs` |
| P6 Account · 1 | `billing` |

The December 6 page review recorded 61 design-complete, two needing refinement (Examples and Pricing), one blocked (Visitor Chat), and partial technical coverage for selected palettes, Fitness and Assistant. These are historical dispositions only. The new ChatWindow removes a former _design dependency_, not the need to inspect actual visitor page integration. Previous agent choices for P2 preferred candidates differed; select using current approved designs and artwork, not model labels.

### B — Platform and customer pages

- Marketing/access: review current homepage and Turkish equivalent, approved Different worlds/carousel choice, platform header/footer, product messaging, real template preview artwork on Examples, login/return path and private/unavailable access. Keep the approved live-site quality bar. Check `pricing` CTA copy/action consistency; avoid fictional checkout or conversion claims.
- Published site pages: maintain each customer's navigation, brand, typography and footer (no platform header/footer leaked into public site). Reuse appropriate section compositions while preserving distinct editorial identities. Review portfolio, CV, visitor chat, blog/article, services, commerce and collection details; verify empty and missing-media behavior. Inspect actual ChatWindow usage in Visitor Chat and public-only context.
- Create journey: preserve **Choose a starting point → Make it yours → private draft**. Only first two are setup views; title + create for blank start, preselected template skips repeated picker, AI optional, optional layout/sections/apps. Public address at first publish, not mandatory at draft creation. Use real preview compositions and truthful state copy; check selected pages, locked homepage, capacity, validation, failed/retried apply and return navigation.
- Editor and publishing: review desktop and mobile Preview / Sections / Edit panels, keyboard, selected section retention, undo/save/dirty state, revision conflict, AI proposal/review/apply/dismiss, translations, site settings, domains, collections, import, portfolio editor, CV and homepage choice. Review publish snapshot, address reuse, draft/private vs. public, menu inclusion separate from visibility, success only after server confirmation.

### C — App Pages and management surfaces

- First inventory the actual page named MyDevStudio App Pages; confirm its canonical screen IDs and distinguish Studio management screens from site-user templates. Reuse shared app shell/sidebar, breadcrumbs, page headers, menus, filters, cards and dialog states. Preserve existing Studio header/footer/chat and current approved navigation. Check account-level `/studio`, sites and site-level context, explicit site switch, empty workspace, permission and offline/error states.
- Review add/manage app pages, app draft configuration, source selection, connection/setup, calendar publishing, preview as visitor, access gate, settings and account Billing. Keep Billing/account/entitlements, publishing, domain management and editor workflows as product pages; do not turn them into user-addable sections. User-addable functional sections and app-page starters belong to the selected site.
- Calendar: owner calendar vs. explicitly curated published snapshot, disconnected/loading/expired/error/no selection states, timezone (`Europe/Madrid` for the supplied sample), accessible event details and create/edit/save retry. Never publish connected calendar data by default. Board: shared columns/cards, empty/loading/comments/error, move menu and keyboard path rather than drag-only operation; don't promise unavailable provider actions. Assistant: current ChatWindow owner and visitor context; review proposals before any write. Jobs: private tracker separate from public curated listings; applications and notes never public; no auto-apply promise.
- Keep existing approved Fitness Today pilot as comparison; inspect Today/Week, workout, meal, reminder and public demo composition against the final UI and new sections. Check completed checkboxes match text/status, owner-only data and sample-only public demo. Review Tasks Today/Week, completion, validation and retained edits. Functional designs must use realistic sample data and truthful connector/runtime capability states.

**Acceptance:** all 64 legacy screen IDs mapped or explicitly retired, all additional active screens reviewed, canonical placement clear, desktop/mobile flows and relevant tablet states checked; no duplicated disconnected controls, privacy or navigation regressions. Document actual route/source parity separately. Do not implement missing services merely to make a review pass.

## 6. D — Website template review

The previous registry inspection found 23 starter records grouped into 18 browsing families. Re-read [template service](../../packages/lib/src/services/pageforge/templates.ts), [block starters](../../packages/lib/src/services/pageforge/block-templates.ts), source schemas and current catalog. Preserve existing stable IDs/version keys; do not count a palette swap as a new template.

| Family            | Historic registry IDs / current design references                            |
| ----------------- | ---------------------------------------------------------------------------- |
| Portfolio         | `portfolio` · Alex Rivera; case study and contact/about                      |
| Career/résumé     | `personal-resume`                                                            |
| Agency/studio     | `agency` · distinct Mellow proposal, work index and inquiry                  |
| Local services    | `local-service`                                                              |
| SaaS/product      | `saas-landing`, `saas-minimal`, `product-launch` · Tallyboard flagship       |
| Mobile app        | `app-launch`                                                                 |
| Coming soon       | `coming-soon`                                                                |
| Photography       | `photographer`, `photo-gallery`                                              |
| Link-in-bio       | `links-creator`, `links-business`, `links-music`                             |
| Restaurant/menu   | `restaurant-menu` · Olive & Ember                                            |
| Trainer           | `trainer`                                                                    |
| Course            | `course` · Slow Bread curriculum                                             |
| Showroom          | `showroom` · Wild Grove storefront proposal is not automatic checkout parity |
| Property          | `emlakci`                                                                    |
| Conference/events | `conference`                                                                 |
| Event services    | `service-event`                                                              |
| Community         | `fan-page`                                                                   |
| Simple starter    | `studio-starter`                                                             |

Also review Fieldnotes (Writer/Publication), Research/Academic, Open-source Project and Cause/Nonprofit proposals, mapping existing registry entries only when the contracts agree. Six flagships (Portfolio, Olive & Ember, Fieldnotes, Wild Grove, Mellow, Tallyboard) receive the first complete-page and artwork review. Confirm the full included page set of each starter, not only its home; incomplete inner pages must be reported. In the earlier session, only flagships had inner pages even where other catalog cards advertised more.

**Review library and creation surfaces:** one consistent visual catalog, details, full preview, shared Create picker, Add-page picker and Saved library. Verify matching actual thumbnails, page counts, category/search/filter, restored scroll/selection, desktop/mobile preview, palette switch, optional pages/apps, bookmarking vs saved reusable templates, empty/unavailable-version/missing-asset states. Public catalog previews show fictional curated samples only; private saved templates and drafts require auth. Preview never creates drafts or consumes capacity. Applying a template creates an independent private draft with fresh identifiers; adding a page inherits existing site appearance and homepage. Treat unimplemented route, transactional or backend guarantees as handoff requirements.

**Section composition:** compare each template to the newly extracted layouts in Sections. Replace only exact compatible local duplicates with native linked instances; preserve layout, hierarchy, content, editable properties and brand mode. Product detail, case study, article, gallery, collection, opening hours, schedule, curriculum, property, publications and releases should reuse the appropriate design where compatible. A complete template must feel like a cohesive website, not a sequence of generic UI cards. Honest sample controls (including shop bag, payments, booking and donation destinations) never imply that external transactions are implemented.

**Acceptance:** each active template is mapped to registry/version or explicitly labeled design proposal; included pages, real previews and responsive composition agree; customer identity stays independent; missing functionality and page gaps have one owner. Verify navigation, error/empty media, long copy, source-supported behavior, and whether every advertised page is actually present.

## 7. E — Template App Pages review

App pages are optional, composable capabilities within a site, not separate duplicate global sidebars or mandatory full predefined applications. A site may combine these sections with website sections in a user-authored page; editor controls configure capability, visibility and safe data sources. Review the current Figma page separately from platform management screens. Keep the active V12 app inventory and its later source specimens as references rather than redraw it wholesale.

| Template family | Reuse from Sections / final UI | Required review |
| --- | --- | --- |
| Tasks / productivity | Daily Tasks, Weekly Planner; shared fields, checkboxes and actions | Today/week, completed state, no task, add/edit validation and owner access. |
| Fitness / workout | Fitness Metrics, Agenda, Fitness Week, Workout; linked agenda and progress | Daily/weekly data, exercise notes, summary, hydration/meal completion, recovery states. |
| Nutrition / reminders | Meal, Reminders, shared form controls | Ingredients, completion, schedule, safe empty/error/permission states. |
| Calendar | Weekly Calendar, Published Events; shared Event Calendar and Dialog | Owner, connection/draft, public curated events only, preview, publication snapshot, no selection/error. |
| Boards | Board Collection, Kanban Board; shared cards/columns/comments | Board directory, list/card detail, empty/loading, keyboard move, provider failure; no private data leak. |
| Jobs | Job Tracker, Public Job Listings | Owner-only saved/applied/interview and separate curated public listing, no automatic application. |
| Assistant | Assistant Conversation and ChatWindow | Owner context vs published visitor context, starters, sending/empty/streaming/error and review-before-write. |
| Public demo | Fictional sample-only view | No owner records, credentials, real applications, connected provider data or live private content. |

Check actual design readiness before proposing app starter registry additions. Never copy owner data, external IDs, access tokens, private messages, unpublished sections or existing handles when creating a starter. Show disabled/not connected states as such. Apply the same user permission rules in an embedded section as in the full app page. Separate static design labels from enforced access controls. If the design requests editable data fields, check schema and supported source/renderer contracts and assign an implementation gap rather than assuming it ships.

**Acceptance:** all active app-template pages mapped to composable section families and actual capabilities; each owner/public distinction and essential state is represented; no app-specific duplicated primitives or duplicated site-wide shell; no leakage by design. Runtime owner isolation and mutation safety remain separate test requirements.

## 8. Shared visual and technical quality gates

### Final UI integration and appearance

Use current [UI manifest](../../packages/ui/package.json), [UI catalog](../../packages/ui/CATALOG.md), registry and actual source declarations. At the pinned revision `@shared/ui/sections` owns section rendering and related public exports; `@shared/ui/assistant` is not an assumed export. Assistant/chat/CV composition belongs to the actual `@shared/assistant` package. Button/StudioButton are under `packages/ui/src/actions`, Card/CardGroup under `cards`, Dialog under `overlays`, Timeline under `display`, Tabs under `forms`; use public exports from the current manifest. Upstream shadcn primitives and custom shared compositions are separate contracts; do not infer a source path from Figma category names.

| Review dimension | Required evidence |
| --- | --- |
| Composition | Clear hierarchy, editorial rhythm, meaningful imagery, balanced spacing, consistent alignment, deliberate depth; preserve approved work and don't force generic grids. |
| Native component contracts | Correct master/variant IDs, text/boolean/swap/slot props, editable labels, nested instance links, no unsupported property or archived reference. Verify properties on representative created instances, not merely definitions. |
| Semantic themes | Real variables/styles, aliases and resolved modes for colors, spacing, radius, typography, border and effects. Compare Light, Dark and Cyan (or appropriate alternate palette), not just mode labels. Template brand modes are intentional where appropriate; no accidental internal Light lock. |
| Responsive | 1440/768/375 for composed pages; representative 320/390 where fit changes. Inspect long Turkish labels, content growth, 200% zoom in actual browser when available, keyboard/open mobile editor, wrapping and horizontal overflow. Test Compact/Spacious and radius/font variants where relevant. |
| States/accessibility | Loading, empty, error, disabled, focus/hover, selected, success, access denied, provider unavailable. Check contrast and non-color state cues, readable touch targets and focus order. Do not add irrelevant states just to increase variant count. |
| Motion | Hover/focus parity, reduced motion, carousel/tabs/folder/board transitions and focus restoration as applicable. Static screenshot, prototype playback and browser interaction are three separate evidence levels. |
| Navigation | Stable platform vs site shell; proper account/site switch, return path, published menu, locale, explicit external link and mobile navigation. |
| Data integrity | Private drafts, authorized owner scope, curated public snapshots, optional integrations, safe sample data, no silent writes or fake success. Record actual source/runtime status. |
| Visual regression | Compare same viewport, theme, content and state before/after authorized changes. Inspect affected consumers of changed section masters. Never use an altered screenshot as the baseline. |

### Known foundation and engineering dependencies

Do not reopen older foundations as new tasks. The December 5 shadow plan recorded phases 1–2 implemented and later foundation notes reported additional progress; reverify actual current token CSS and Figma modes before flagging gaps. Previous decision: canonical `none/soft/medium/strong` with safe persisted-value compatibility, max `shadow/lg` for these design specimens, serif Georgia in code with Source Serif 4 as historical Figma substitute when Georgia unavailable. Check effective code values and native effect/style mappings, not historic counts or assumed fixed colors. Route any unresolved shadow cascade, contrast, typography/font, glow/Background/SectionFrame effects or token naming issues to the existing foundation/UI plan and owner. No new collections, invented tokens or arbitrary overrides.

The Mezatonline audit considered 20 candidates; its portable gaps (Banner/StatusIndicator semantics, localized GalleryLightbox and expandable CardGroup, sparse metric cards, optional page-heading composition, hover image/quiet reveal, ghost/outline Card surfaces) are **conditional dependencies**. Check current DevHub APIs and final Figma UI before declaring one missing. Do not import auction/business code, start another marketplace design or implement those features from this review. A needed visual dependency is a single handoff item in the separate UI/React plan.

The December 6 UI audit's 671 unique public visual declarations and 50 local-only declarations were a prior source census, not a final coverage count. Use the existing JSON ledger and current [UI/React/Code Connect plan](2026-12-07-figma-library-react-code-connect.md) for updated source-to-design and design-to-source mapping. Match public props/exports and canonical node IDs. Do not map decorative artwork, arbitrary page frames, wrappers or duplicated nested instances as independent Code Connect targets.

## 9. Verification, evidence and user acceptance

| Gate | Actual procedure | Initial status |
| --- | --- | --- |
| Inventory | Live Figma page/frame/master enumeration, reference and geometry audit; compare current repository revision. | Open; prior Sections baseline only |
| Visual | Inspect rendered representative specimens across width/theme/state matrix and affected consumers. | Open; prior screenshots only |
| Native props | Instance overrides and swap/exposure tests; no broken or archived refs; review source-backed variants. | Open |
| Prototype | Play key navigation, consent, editing, calendar, folder/tabs/boards where supported; record blocked playback. | Not verified |
| Runtime | If accessible, compare approved Figma to live app or real Storybook; inspect actual browser behavior, permissions, focus and reduced motion. | Not verified |
| Code mapping | Check relevant existing mappings and actual public prop/source contracts; hand off gaps to separate plan. No publishing. | Not verified |
| Docs | From selected checkout run `pnpm check:links` and `pnpm check:docs` after installing the plan and migrating references. | Not run |

If a later separately authorized React task is needed, follow the repository's [Storybook integration rules](../skills/mydevstudio-design-director/references/storybook-integration.md), available `/component-docs` and `/write-stories` skills before visual code edits, real story tests and `/ui-review` where available. Run applicable focused tests, `pnpm check`, `pnpm test`, `pnpm build:studio`, and browser checks using actual scripts/config. E2E was previously reported not working; confirm current availability, do not report skipped tests as passed. Code-only work and Code Connect publication are not prerequisites for a read-only Figma critique. They are separate acceptance gates for shipped parity.

After each workstream, give the coordinator a compact evidence report: reviewed count vs actual inventory, keep/improve/proposed/blocked counts, prioritized findings with Figma links, source/renderer/variant gaps, exact rendered specimens, mutation/rollback impact (if authorized), unverified checks and owner. Final approval requires the user to select changes and proposals; design reviewer approval is not user approval. A clean existing composition can pass without an edit.

## 10. Consolidation, source history and safe deletion

This plan replaces the _active review queues_ in the 14 specified files. Historical decisions, screenshots/node IDs, source findings and completion evidence remain retrievable at the pinned commit below. They are not independent new tasks or current approval claims. The current UI/React/Code Connect plan, foundation follow-ups, PageForge implementation plans, specific Create/Editor/App plans, lead handoff and JSON inventories were **not** included in the requested deletion list; keep them. Where a retained plan has a Figma review queue, link it to this plan for that scope rather than running it concurrently. Keep separate implementation responsibilities and their evidence intact.

| Superseded file (pinned copy) | Incorporated into |
| --- | --- |
| [2026-12-05-figma-opus-review-plan.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-opus-review-plan.md) | A, native QA, prior review evidence |
| [2026-12-05-figma-sonnet-creative-plan.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-sonnet-creative-plan.md) | A, approved creative baselines and section inventory |
| [2026-12-05-figma-sonnet-session-record.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-sonnet-session-record.md) | B/D, prior page and template nodes; historical limitations |
| [2026-12-05-figma-template-experience.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-template-experience.md) | D, registry, page compositions and discovery |
| [2026-12-05-figma-templates-create-program.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-templates-create-program.md) | B/D/E, creation flow and engineering handoff boundaries |
| [2026-12-05-figma-token-audit.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-token-audit.md) | Shared appearance/binding review |
| [2026-12-05-figma-v12-pages-gpt-review.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-v12-pages-gpt-review.md) | B/C/E, 64-screen dispositions and QA |
| [2026-12-05-figma-v12-pages-master-plan.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-v12-pages-master-plan.md) | B/C/E, 64-screen coverage and journeys |
| [2026-12-05-figma-v12-pages-sonnet-design.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-v12-pages-sonnet-design.md) | B/C/E, creative priorities and approved composition evidence |
| [2026-12-05-shadow-tokens-code-reconciliation.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-shadow-tokens-code-reconciliation.md) | Foundation dependency and historical verification |
| [2026-12-05-visual-baseline-and-navigation.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-visual-baseline-and-navigation.md) | Responsive, theme, accessibility and navigation gates |
| [2026-12-06-figma-ui-coverage-audit.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-06-figma-ui-coverage-audit.md) | Shared UI coverage dependency and preserved audit evidence |
| [2026-12-06-mezatonline-shared-ui-gaps.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-06-mezatonline-shared-ui-gaps.md) | Conditional shared UI dependencies; not marketplace work |
| [MyDevStudio-ChatGPT-Work-App-Pages-Plan.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/MyDevStudio-ChatGPT-Work-App-Pages-Plan.md) | C/E, Fitness pilot protection and app review |

**Before deleting the old files:** in the selected checkout, confirm `pwd`, `git rev-parse --show-toplevel`, `git status --short`, compare local plan contents with the pinned versions and migrate local-only decisions/evidence. Search inbound Markdown and JSON references to each exact filename using `rg -n --fixed-strings '<old-filename>' .agents docs AGENTS.md DESIGN.md` (repeat per filename and include other tracked paths when needed). Redirect active review references to this plan; historical evidence references should point to the pinned original rather than pretending the new plan contains every historical screenshot. In particular, the current UI/React plan references the December 6 coverage audit directly, and retained lead/Create/Editor/foundation plans reference older program docs. Retain the JSON audit and screen inventories. Do not delete a plan with unresolved inbound references or unique local-only evidence. Run link/docs checks against the resulting working tree. Only the user or an explicitly authorized agent deletes the 14 files; no auto commit, push or PR. This plan has no local links to any of the 14 deletion candidates.

## 11. Completion evidence

| Task / item | Figma node or source | Evidence, actual result and verdict | Owner / remaining gap |
| --- | --- | --- | --- |
| Baseline (historical) | Sections `287:7464` | December 7 structural audit: 15 categories, 119 families, 402 components, 1,429 linked instances; no broken/archived refs or audited geometry overlaps. Fresh review still required. | Coordinator |
| Known blocker | Theme review `1026:57462` | Dark/Cyan rendered legacy Experience and YouTube with Light surfaces; follow-up stopped at tool limit. | A; re-inspect mode locks |
| Planning evidence | Remote `5cfa8f6` | All 14 source plans fetched; current UI manifest and section/template sources inspected. Local working tree and new Figma review not run. | Coordinator; install and migrate links |
| P0.2 | Pinned source plans and retained links | Compared all 14 pinned originals against the checkout. Two local files match, 12 were already absent. Routed active queues and historical links without deletions. | Coordinator |
| P0.3 | Five canonical Figma IDs | Assigned three non-overlapping source review lanes plus one Figma coordinator. Kept the scoped Sections archive and recorded the baseline and approval conditions. | Coordinator |
| P2.1 | Evidence ledger F1–F12 | Deduplicated five workstreams and assigned source, UI foundation and Code Connect dependencies to their owning scopes. | Coordinator |
| P2.3 | Review-only disposition | Recorded bounded proposals, current-state evidence and their acceptance criteria. No approved polish batch was active. | Coordinator |
| P3.3 | Evidence ledger and remaining gates | Recorded 241 individual dispositions, 64 legacy screen mappings, tested specimens, source contracts and remaining acceptance checks. | Coordinator |
| P3.4 | Repository documentation | pnpm check:docs, pnpm check:links --no-external, and a targeted local link check over all ten changed Markdown files passed on Node 26.13.1. | Coordinator |
| A visual pass | Sections 287:7464 and per-board ledger | Rendered all 108 active rows across 15 categories. 68 Keep, 38 Improve and two desktop acceptance blockers. Recorded the matched three-mode sample and exact native Light override scope. | Sections reviewers |
| A1.3 | Work and Interactive boards | Rendered all 22 boards including the eight tablet variants. Recorded responsive, Timeline, Tabs, FAQ, Custom and source renderer outcomes. | Sections reviewers |
| A1.4 | Boards through Assistant | Rendered all 33 boards in categories 08–14, including examples of loading, empty, error, focused and completed states. Recorded design-only functional proposals and existing source boundaries separately. | Sections reviewers |

Append evidence as work completes. The checklist below is the only active task checklist for this review. Mark tasks through the repository helper only after actual acceptance evidence is recorded. Keep worktree changes uncommitted unless user requests otherwise.

### Live read-only review

The [per-item evidence ledger](2026-12-07-figma-final-review-evidence.md) records 241 canvas rows, 64 mapped V12 IDs and 47 rendered or played specimens. The five canvases were inspected separately from the shared UI page. The current checkout was `main` at `c45d90c0bb7b8980bf8f9cdbcf0879ba42551304`. The Figma connector exposed live nodes without a saved revision ID. Figma remained in review mode.

The leading findings are the explicit Light overrides inside Experience and YouTube, insufficient Cyan Daily Tasks text contrast, the failing title-only Create prototype link, the empty Visitor Chat composition, template page-set and thumbnail drift, and the difference between PageForge app proposals and standalone runtime capabilities. The ledger contains exact nodes, scope, owners, requested approval and acceptance for each proposed change.

The released homepage example preview and the Turkish route played in a browser. The phone template prototype reached the private editor and first-address review. The title-only and simulated-release paths have open issues. Source reviewers recorded 96 passing focused tests. Authenticated Create browser tests stopped at the fixture sign-in redirect, and a fresh isolated fixture build timed out during compilation.

Of 14 prior plans, 12 were already absent from this checkout. The two still present match their pinned copies. The pinned references retain all 14 originals. Current retained plans now link to the final queue and historical references as appropriate. Prior bundle checksums and historical test records retain their original provenance.

## Execution checklist

- [ ] **P0.1** Confirm selected checkout, current Git/Figma revisions, five page IDs, current shared UI masters, scope locks, approved baselines and available tools; record inventory.
- [x] **P0.2** Migrate old-plan local-only evidence and inbound references; verify retained engineering plan boundaries before any authorized deletions.
- [x] **P0.3** Assign non-overlapping review owners, define canonical IDs and capture recoverable baselines where polish may follow.
- [ ] **A1.1** Reconcile Foundations, Services, Identity/Text and Portfolio families, protected layouts and editable properties.
- [ ] **A1.2** Review Media/Editorial and Offers/Conversion: consent, external links, forms, Pricing, CTA/Calendar Link property-safe reuse and responsive states.
- [x] **A1.3** Review Work/Structured Data and Interactive families: eight tablet variants, Timeline, Tabs, FAQ, Custom and renderer coverage.
- [x] **A1.4** Review Boards/Scheduling, Commerce, Education, Tasks, Fitness, Jobs and Assistant families; classify proposed versus supported sections and layout variants.
- [ ] **A1.5** Verify native reference/property integrity, SectionFrame grid, rollback archive, FolderStack alternative and Light/Dark/Cyan review (including legacy Experience/YouTube theme locks).
- [ ] **B1.1** Map and review P1/P2 screens, current extra public pages, approved platform shell, real example thumbnails and visitor chat integration.
- [ ] **B1.2** Review P3 Create flow and optional choices, selected site/template, private draft, retry and first-publication address.
- [ ] **B1.3** Review P4 editor/publish, mobile panels, settings, translation, collection/import/AI, portfolio/CV and visibility/preview/release states.
- [ ] **C1.1** Inventory and review App Pages management surfaces, Studio/site navigation, app library/settings/configuration and account-only Billing.
- [ ] **C1.2** Review app-specific workflows and connection/empty/error/permission states; reconcile overlap with Template App Pages without duplicating screens.
- [ ] **D1.1** Verify six flagship website families, complete inner pages, branding and canonical section dependencies.
- [ ] **D1.2** Review remaining existing and proposed website templates, stable registry/version mapping and actual included page sets.
- [ ] **D1.3** Review library/details/preview/Create picker/Add page/Saved surfaces with real thumbnails, navigation and safe sample/owner boundaries.
- [ ] **E1.1** Review Tasks, Fitness, Workout, Nutrition, Reminders and public demo template pages; link functional sections and inspect completeness/states.
- [ ] **E1.2** Review Calendar, Boards, Jobs and Assistant app templates; verify design-level private/public boundaries, connected-source states and composability.
- [x] **P2.1** Deduplicate the five workstream findings; record current source/registry, foundation and Code Connect dependencies without executing unrelated engineering tasks.
- [ ] **P2.2** Obtain user approval of any proposed polish scope; record Keep decisions and preserve original/approved designs.
- [x] **P2.3** If approved, complete scoped corrections with before/after, instance/property and dependent-consumer verification; otherwise record the review-only disposition and do not mutate.
- [ ] **P3.1** Independently verify responsive/theme/localization, accessibility, state and navigation matrix; record actual screenshot, prototype and runtime evidence separately.
- [ ] **P3.2** Re-audit all five active pages for geometry, duplicate/broken/archived references, correct master usage and canonical placement; review remaining exceptions.
- [x] **P3.3** Record final counts, individual decisions, remaining blockers and source/runtime/Code Connect handoff; ensure no unverified capability is labeled shipped.
- [x] **P3.4** Run applicable local Markdown/link checks after installing the plan and any approved reference migration; record exact commands/results.
- [ ] **P3.5** Present final findings and Figma links to the user for approval; obtain explicit decision before publication, implementation, broader redesign or release.
