# MyDevStudio and PageForge AI product and implementation plan

**Date** November 30, 2026 **Status** Proposed for review. The roadmap describes future implementation. **Goal** Let somebody build and publish a custom site from a blank canvas, with editable pages and sections stored as versioned JSON in Supabase. Add templates and an AI assistant on that same document model.

## 1. Product direction

Keep **MyDevStudio** as the product and account experience. Use **PageForge AI** as the working name for the builder inside it. Give **Sites** a first-level place in Studio alongside the portfolio and CV tools. Start with the current monorepo, Supabase identity, Vercel deployment and shared design system. Revisit branding and deployment isolation after adoption or traffic gives a reason to split.

A portfolio becomes one possible site starter. The same account can make a portfolio, a landing page for a product, and a menu for a family business. Each site has its own pages, navigation, visual identity, publishing history, and URL. A restaurant can start with its menu as the homepage and add a story, gallery or reservations page later. A trainer can combine pricing, a gallery and a blog inside one site. A page can adopt any supported layout and sections regardless of the original template.

| Approach | Benefits and cost | Decision |
| --- | --- | --- |
| Continue expanding pages inside the portfolio profile | Fast for homepage improvements. Generic sites inherit a résumé-shaped model, profile ownership and whole-document limits. | Continue using this model for existing portfolio flows. |
| Add a site builder inside MyDevStudio | Reuses identity, sections, theme, billing and publication patterns. Requires new site ownership and storage. | Recommended for the platform. |
| Relaunch the old PageForge repository as a separate product | Gives PageForge independent releases and branding. Requires a second product shell and integration with current portfolio, accounts and billing. | Revisit only if the platform needs independent operations. |

### Build the custom editors first

Ship the Site Builder and Page Builder as one manual workflow. The Site Builder owns site settings, theme, navigation, homepage selection and publishing. The Page Builder owns a page’s slug, SEO, layout, and the sections the owner adds, edits, moves or removes. For the first release, a signed-in user creates a blank site, adds two differently structured pages with reusable sections, saves, reloads, previews and publishes. Use generic Home and About pages to validate the flow. A restaurant or QR menu will be a later starter built with the same controls.

### What exists today

| Area | Source reviewed | Consequence for this plan |
| --- | --- | --- |
| Portfolio page builder | The November 18 design and implementation plans, the checked-in `packages/config/src/pages/{types,layouts,legacy,public-projection}.ts` and `packages/lib/src/schemas/page/document.ts` at MyDevStudio `2a8d58db`. | Reuse the six layout IDs, five regions, placement invariants, validation and publication design where they fit. The existing `PortfolioSiteDocument` is profile-bound, with 12 pages and a 250,000-byte profile limit. Generic sites need independent persistence and limits. |
| Section UI | `packages/config/src/sections/authorable-sections.ts`, `packages/ui/src/registry/components.json`, `packages/ui/src/sections/section/`, the section family folders and the November 18 spacing work. | Reuse `SectionFrame`, `SectionHeading`, controls and compatible renderers. Inspect actual content models and states before advertising a section or variant. |
| Public portfolio and CV | `apps/my-dev-studio/app/[username]/page.tsx`, `app/[username]/cv.pdf/route.ts`, `services/portfolio/`, `packages/lib/src/services/portfolio/publication.ts` and the publication migrations and PGlite tests. | The username route still branches between existing portfolio renderers. Keep those links, publication and privacy rules live while introducing separate site releases. |
| Portfolio composition and import | `packages/lib/src/services/portfolio/pageforge-import.ts`, existing section-template editor and the fixture browser test `e2e/edit/section-library.spec.ts`. | Reuse compatible conversion routines. The current importer flattens PageForge regions into sections. A site importer needs explicit region mapping and a review step. |
| Billing | `packages/billing/src/index.ts`, `packages/billing/src/server/repository.ts`, `app/api/billing/` and the premium entitlement migration. | Build on account-level billing and webhook synchronization. Existing AI request metering and site capacity have different rules. |
| PageForge AI | Local checkout at `82ee192`, with the GitHub default-branch `PageBuilder.ts` also inspected. Reviewed its builder, template definitions, page types, section examples and AI generator demo. | Carry forward declarative configuration, template factories, section dispatch and composition ideas. The inspected AI website generator uses timer-based simulation. Build the production assistant on the existing MyDevStudio integration. |

The November 18 plans still describe useful portfolio and section work. This proposal changes the destination for **generic** multi-page storage, billing, routing and rollout. During the first milestone, reconcile shared tasks with those plans and reuse verified changes already in the checkout. PageForge references include the [builder](https://github.com/yusufyilmz/pageforge-ai/blob/82ee192f7b9125bf42b899fb3e356c2be4983eb2/src/lib/services/page-builder/PageBuilder.ts), [templates](https://github.com/yusufyilmz/pageforge-ai/blob/82ee192f7b9125bf42b899fb3e356c2be4983eb2/src/lib/services/page-builder/templates.ts) and [renderer](https://github.com/yusufyilmz/pageforge-ai/blob/82ee192f7b9125bf42b899fb3e356c2be4983eb2/src/components/universal-page/UniversalPage.tsx).

## 2. User experience

1. Open **Studio → Sites → New site**. Start from a blank site with a name, optional slug and language. After the manual builder ships, offer a starter gallery. Preview starters without creating a site or spending page capacity. Add AI creation as a later entry point.
2. Pick a page in a list grouped by status. Create, duplicate, reorder in navigation, rename, choose as homepage, or archive with a link-impact preview. Draft pages stay available to the owner before publication. Show a copyable link for pages in the current live release.
3. Build the page in a canvas with a **Pages** panel, a **Sections** outline, and a **Content / Design / Settings** inspector. On a narrow screen, keep preview as the main view and open the list and inspector in sheets. Provide keyboard-accessible move controls alongside drag and drop. Match the actual site styles in desktop and phone previews.
4. Use **Content** for copy, links, lists and media. Use **Design** for layout, variants, spacing density and theme overrides. Use **Settings** for title, slug, social image, indexing and page inclusion in the next release. Keep viewport, selection and undo state local to the editor.
5. Autosave the private draft with a visible saving, saved, offline or conflict state. Retain unsaved edits on a failed request. For a conflict, show which page or settings changed and allow recovery or an explicit reload after preserving the local draft. Keep undo/redo for draft operations. Restoring a release creates a draft for review.
6. **Review and publish** shows page adds, changes, removals, redirects, metadata and public media. Publish an approved saved revision. Show the live URL and the release timestamp. Support individual page withdrawal from the next release and full-site unpublish with confirmation.
7. Show plan usage on the Sites screen and near the page creation action. At a limit, explain what counts, link to archive where appropriate, and offer **Upgrade** using the existing billing flow. Keep editing and exporting accessible.

**Editor decisions.** Scope the first editor to structured sections with named regions and a small set of responsive layouts. Use bounded nested blocks later for columns, accordions and simple repeaters. Persist each section instance as a versioned, typed document with its own database row. Persist ordered placements on the page, with independent placement IDs and presentation options. Start with page-owned sections and duplicate by assigning fresh IDs and copying content. Introduce deliberately shared sections later, with a list of affected pages before an edit. Keep semantic page title, keyboard navigation, heading order, reduced motion, image alt text and high contrast available on every tier.

**Responsive behavior.** Page regions own the gap between sections. The section frame owns heading and content spacing. Cards own their inner padding. Reuse current token-backed Tailwind utilities and controlled theme options. Test 320, 390, 768 and 1440 pixel examples, including long copy and empty states. Theme independence matters when one account manages several brands. Support a site language and locale-aware currency, hours and dates early, with Turkish and English template examples. Multi-language versions of one site can follow once route and content translation rules are defined.

## 3. Templates, pages and sections

After the custom builders ship, use their document contracts for all starters and presets. Distinguish a **site starter** (page set, navigation and theme), a **page template** (one editable layout), a **section preset** (content structure and presentation), and a reusable **section** (the owner's content). Keep stable template IDs and versions. Applying a starter copies draft content with new IDs. Template updates never rewrite user sites. Starting with a template should be fast even when its full sitemap is more than the owner needs. Show every page and its cost before creation and let the owner choose a fitting subset with a homepage. Browsing uses fictional content. Mark sample values in a new draft and flag unresolved demo contact details, prices and links in publish review.

| Starter | Suggested pages | Sections and visitor action | Delivery |
| --- | --- | --- | --- |
| Professional portfolio | Home, Work, About, Contact | Intro, featured work, experience, skills, testimonials, socials and a link to the existing CV where authorized | Pilot |
| Product launch | Home, Features, Pricing, FAQ | Media hero, benefits, proof, comparison, pricing and signup or buy link | Pilot |
| Photo gallery | Home, Gallery, About, Contact | Cover photo, grid or masonry, keyboard-friendly lightbox, captions and inquiry | Pilot |
| Restaurant and QR menu | Home, Menu, Visit | Hours, address, gallery, menu categories, prices, dietary labels, directions and reservation link. Standalone Menu works as Home. | Pilot |
| Personal trainer | Home, Coaching, Results, Contact | Programs, pricing, qualifications, testimonials, transformations with permission and booking link | Starter expansion |
| Showroom | Home, Collections, About, Contact | Collection tiles, feature showcase, product grid, category filter and inquiry | Starter expansion, collection-backed detail follows |
| Fan page | Home, Gallery, News, Links | Hero, fan timeline, media, events and official external links where available | Starter expansion |
| Emlakçı / real estate agent | Home, Listings, About, Contact | Featured properties, category or location labels, price and availability, agent contact and viewing inquiry | Starter expansion, collection-backed detail follows |
| Blog / magazine | Home, Blog, About, Contact | Featured story, author/byline, topic list, article, related posts and archive | Content collections |
| Service business and events | Home, Services or Agenda, Team, Contact | Services, team, schedule, pricing or RSVP links. Useful for studios, local businesses and event organizers. | Starter expansion |

### Section work by family

| Family | Reuse and improvements | Acceptance |
| --- | --- | --- |
| Story and conversion | Reuse Hero, About, Features, FAQ, Testimonials, Pricing and CTA. Add centered, split, cover and reading-led layouts where they change content hierarchy. | The same authored content survives a variant change and looks intentionally different across variants. |
| Media and showcase | Reuse Gallery Grid, Showcase, Projects and media controls. Add grid, masonry or featured image layouts, aspect ratio presets, accessible lightbox, captions, media fallbacks and responsive images. | Images reserve space before loading and long captions stay within the layout. Keyboard lightbox operations return focus to the original item. |
| Food and local business | Inspect Menu, Map, Contact Info and Calendar Link. Add typed category, item, currency, price, dietary label, opening-hour and exception fields. Local contact actions use explicit destinations. | Prices of zero and omitted prices have distinct display. Availability and allergen claims come from the author. A printable menu and stable QR destination work without signing in. |
| Storefront and property | Wrap existing Shop Items, Property and Showcase patterns with typed product and property fields, optional measurements, status and inquiry destinations. Preview missing values and support simple category filtering. | Empty and off-market states display correctly. A button labeled Buy opens the supplied checkout destination, and Inquiry opens the configured contact path. |
| Editorial | Evolve Posts Grid, Blog Page, Heading, Text and Table of Contents. Add article and card layouts, author/date, tags, pagination and safely rendered rich text. | Published indexes and related content resolve only published entries in the same site. Draft slugs and unpublished records stay private. |
| Shared site furniture | Add brand header, navigation, footer and small mobile menu. Reuse token-driven controls and headings. Support one level of navigation grouping when validated. | Home, active link, skip link, keyboard menu and pruning of withdrawn destinations work on all starters. |

**Delivery rule.** Attach a section to the public picker only when its data schema, variant mapping, inspector, renderer, accessibility states, sample fixture and Storybook entry agree. Each starter must exercise genuinely different composition. Four previews of the same hero with different colors count as one layout. Keep the first release focused on phone-friendly publishing and external email, phone, WhatsApp, maps, booking and checkout links. Native forms and inbox, calendar availability, ecommerce inventory and checkout, MLS feeds, member areas and template-marketplace payments each require their own integrations and operation model.

## 4. Architecture and data model

```mermaid
flowchart TD
    Editor["Studio editor"] --> Draft["Private site drafts"]
    Template["Starter or AI proposal"] --> Editor
    Draft --> Preview["Owner preview"]
    Draft --> Publish["Validate and publish"]
    Publish --> Release["Active public release"]
    Release --> Visitor["Public page and metadata"]
```

### Storage and ownership

| Proposed entity | What it owns |
| --- | --- |
| `sites` | Relational columns hold UUID, owner, normalized handle, lifecycle, settings revision and live release pointer. A `settings jsonb` document holds schema version, display name, locale, theme, navigation and homepage ID. |
| `site_pages` | Relational columns hold UUID, site FK, normalized slug, archive state and draft revision. A `document jsonb` field holds schema version, title, SEO, layout and ordered placements referencing section IDs. Save and update pages independently. |
| `site_sections` | Rows hold a stable UUID and the parent page/site foreign keys. A `document jsonb` field holds schema version, registered section kind and typed content. Page placements hold instance order, region and presentation. Begin with page-owned sections. |
| `site_page_revisions` and settings history | Saved immutable page revisions capture the page document and exact section documents together. Keep editor identity, timestamps and bounded retention. Restore generates a new draft revision. |
| `site_releases` and `site_release_pages` | A release captures projected site theme and navigation, indexability and home page, plus exact public page versions. Store immutable per-page public projections and reference an unchanged projection across releases when useful. A single active pointer establishes consistency. |
| `site_assets` | Tenant-owned uploads and renditions with ownership, safe file type, dimensions and delivery state. A release references only assets approved for that projection. Track historical references before cleanup. |
| `site_slug_aliases` and later `site_domains` | Release-consistent redirects for old names and verified custom hostname mappings. Add domain mapping later. Keep uniqueness and alias rules explicit from the start. |
| Later `site_collections` and `site_entries` | Typed collections of posts, properties, products, albums or menus. Store entry revisions and release projections separately from manually authored pages. Index by site, collection and entry slug. |

### Versioned JSON documents

Store a typed JSON document in each site, page and section row. Keep identity, ownership, route uniqueness, concurrency, and live pointers in relational columns. Use database constraints for ownership links and route uniqueness, and shared Zod schemas for complete payload validation. Theme, layout and section kinds use registered IDs so new components can be exposed deliberately. Each document carries its own schema version. Add upgrade functions for older saved documents and reject unknown future versions with a clear error.

Example authoring documents, with shortened IDs for readability. Each value represents the JSON stored in a separate row.

```json
{
  "siteSettings": {
    "schemaVersion": 1,
    "name": "Example Studio",
    "locale": "en",
    "theme": "studio",
    "homePageId": "page-1",
    "navigation": [{ "pageId": "page-1", "label": "Home" }]
  },
  "pageDocument": {
    "schemaVersion": 1,
    "title": "Home",
    "layout": "flow",
    "placements": [
      { "id": "placement-1", "sectionId": "section-1", "region": "hero", "variant": "centered" }
    ]
  },
  "sectionDocument": {
    "schemaVersion": 1,
    "type": "hero",
    "content": { "heading": "Welcome to Example Studio", "body": "Take a look around." }
  }
}
```

- Resolve and validate a site settings document, a page and its section references into the same render contract for the editor canvas, preview and public renderer. The anonymous renderer reads frozen published projections, so a private section edit is visible to the public only after publication. Site and page scope are enforced in reads and writes.
- Add, edit, reorder, duplicate and remove sections through typed draft operations. Save a changed page document and its affected section rows atomically under the same expected page revision. A stale edit must preserve the saved page and the owner’s unsaved input.
- Store section kinds, field definitions, allowed variants and defaults in a registry backed by the shared schemas. Keep compiled renderers in code. JSON stores the content and approved settings. Derive the assistant’s structured contract from the same schemas and registry when it ships.
- A future template or AI assistant can propose JSON for a whole new site or a typed change to an existing section. The app allocates real IDs, validates the proposal, applies owner and capacity rules, and saves an editable draft after review. Publication remains a separate action. Templates, fixtures and import/export packages can use JSON files containing the same documents. Supabase is the source of truth for authored content.
- Add bounded blocks and bindings after the manual editor is stable. Start data bindings with manual inputs, same-site collections and authorized published-portfolio inputs. A later external connector needs a bounded server adapter, cache policy and a per-publication projection. Keep content, links and media constrained to supported data. A failed external read can fall back to the last validated projection or a defined empty state.

Use one render path for the section picker, owner preview and public release. Supply synthetic, authorized draft or projected public inputs at the app boundary. Make theme resolution site-specific in the app shell. Keep public rendering server-first and hydrate only interactive sections. Keep structured HTML for content and opt-in embeds behind supported adapters with lazy loading and clear fallbacks.

### Repository placement

| Ownership | Existing anchors and proposed locations |
| --- | --- |
| Routes and app binding | Use `apps/my-dev-studio/app/studio/sites/`, `app/s/[siteSlug]/` and `app/api/sites/` for thin entries. Place site-only editor screens in `views/site-builder/`, public composition in `views/published/`, and session, preview, publish, routing and metadata adapters in `services/site-builder/`. The current `services/site/` handles platform presentation and SEO. Review those adapters, root layout, proxy, robots and sitemap together. |
| Shared documents and metadata | Reuse portable layout and region types from `packages/config/src/pages/` where compatible. Group versioned site, page and section types and section definitions under `packages/config`. Add starter definitions after the manual builder. Keep the existing profile-shaped type intact and share only its portable pieces. |
| Validation and persistence | Proposed `packages/lib/src/{schemas,repositories,services}/site/`, with shallow exports and migrations under `supabase/migrations/`. Reuse the existing repository conventions, typed clients and projection patterns. Keep generated database types and grants current. |
| Shared renderer and editor controls | Existing section folders and `packages/ui/src/sections/section/` own reusable section rendering. Put reusable page renderer, canvas controls and pickers within `packages/ui` with shallow exports. App-specific data and navigation arrive through props. |
| Billing and AI | `packages/billing` owns subscription plan resolution, Stripe and capacity policy definitions. Shared site services enforce allocation in the same storage transaction as the write. `packages/assistant` owns proposals and explicit review workflows. |
| Verification and guides | Add feature sections and contents entries in `docs/testing/manual-testing.md`. Keep automated journeys under `apps/my-dev-studio/e2e/`, database checks in the existing PGlite layout and stories beside reusable UI. Regenerate catalogs when exports change. |

### Routes and publishing

- Studio editing uses stable IDs, for example `/studio/sites/<siteId>/pages/<pageId>`. Public MVP routes are `/s/<site>` for Home and `/s/<site>/<page>` for simple pages. The separate namespace avoids collisions with `/<username>`, `/<username>/cv.pdf`, edit, chat and platform routes. Reserve system slugs, normalize before uniqueness checks, and bound characters and depth. Later collection routes use `/s/<site>/<collection>/<entry>`, with the route manifest preventing conflicting paths.
- Store internal navigation using page IDs. Resolve links against the release being rendered. A slug change becomes public only with a release. Preserve previous public paths as same-site redirects where valid. Protect reserved handles, prevent redirect chains and loops, limit or retire aliases through an explicit policy, and withdraw aliases with their site. Keep a single canonical URL if aliases or verified custom domains are present. Include only indexable active routes in the sitemap. Before using the new prefix, audit published username claims for `s` and prove the legacy `/s` homepage and subroutes still resolve if it is already claimed.
- Save draft pages using optimistic concurrency. The publish review selects exact page and settings revisions and produces a reviewed manifest. A transactional publish verifies the confirmed owner and review token, rechecks revisions and quotas, projects visible content and swaps the active release pointer only after all rows and route claims succeed. Use idempotency keys for retries. Concurrent page changes, publish and withdrawal are explicit conflict cases. Keep canary and rollback paths independent of the legacy portfolio system.
- Use owner-only preview with private, no-store responses and no indexing. A later shareable preview uses expiring, revocable tokens and strict scope. Anonymous site resolution depends on the active release and visibility. Public pages, JSON-LD, social cards, navigation, embeds, sitemaps and assets all use that release's public projection. Withdrawn pages become unavailable across surfaces. A public download already copied by a visitor cannot be recalled.
- For the pilot, start with draft and public visibility. Evaluate legacy unlisted, password and scheduled publication patterns in a follow-on slice. Introduce shared caching only after publish and withdrawal invalidation covers affected pages, redirects and metadata. Keep private responses outside shared caches. On a purge failure, bypass stale cache for the affected site, retry and alert.
- RLS and server-side checks enforce tenant boundaries on settings, pages, revisions, collections and asset ownership. Mutations use same-origin checks and hold verified identity at the app boundary. Test current release data and public assets separately from draft files. Use private draft storage and a distinct published-media delivery path. Validate media type and size, strip unnecessary metadata, reserve quotas for pending uploads, and clean orphans after a tested retention window. Keep beta uploads owner-authored photos with bounded renditions and no arbitrary remote server fetching. Defer custom embeds and third-party tracking until permitted adapters exist. Support reporting, withdrawal and handle controls for abuse before opening self-service broadly.

## 5. Free, Premium and growth

Treat these as launch hypotheses. Decide the production price after an invite-only pilot shows conversion, media costs and support needs. Invite accounts into the pilot with server-owned entitlements. Start the paid launch only when checkout, portal updates and reconciliation have passed a Stripe test-mode exercise. Make limit values configurable and available to the UI from the same server-owned policy.

| Dimension | Free proposal | Premium proposal | Later |
| --- | --- | --- | --- |
| Active sites per billing account | 1 | 3 | Additional capacity for agencies or individual brands |
| Active authored pages per site | 5 including the homepage | 50 including the homepage | Higher configurable tiers after load tests |
| Starters and publishing | Core starter library, hosted URL, publish and unpublish | More design presets and history, same publishing workflow | Curated packs, collaboration and staging |
| Media | Initial hypothesis of 100 MB stored per account | Initial hypothesis of 2 GB stored per account | Usage-based storage upgrades once costs are measured |
| Content collections | Provisional ceiling of 30 active entries per site across collections | Provisional ceiling of 500 active entries per site across collections | Higher entry and transfer allowances after load tests |
| Domains and appearance | Hosted URL and standard theme controls | Custom domain and optional branding controls once delivery is proven | Additional domains, shared style libraries |
| AI | Templates and manual editor. Consider a small trial allowance when costs are known. | Optional measured generation allowance via account billing | Additional generation credits and approved automation |

**Counting.** Active sites are non-archived sites. Active pages include private drafts and live authored pages. A page withdrawn from the active release still counts while its draft is active. An archived page frees one slot after its live route is withdrawn and the history is retained. Home must be replaced before it can be archived. Duplicating and restoring a page use a slot, and template application checks the complete page set before writing. Collection entries have their own count, even when they resolve to detail URLs. Site duplication, import and future AI apply all use the same authority. Existing portfolio profiles count separately from site-builder capacity. Opt-in copies into the new builder use the normal limits.

**Enforcement.** Allocate inside the same transaction as create, duplicate, import, restore or asset reservation. Take a stable account lock and site lock in a documented order. Enforce owner and entitlement state in the database write path so a client or concurrent request cannot bypass a limit. Return a typed quota error with current and permitted counts and a recoverable UI action. Make retries idempotent. Track storage bytes for all retained files, including assets needed by old releases until cleanup. Set separate technical limits for request size, layout depth, media dimensions, section instances, version retention, concurrent publications and collection page size. Determine final caps from seeded worst-case fixtures and measurements.

**Expiry and downgrade.** Keep existing published pages on the hosted URL and preserve all drafts, exports and current edits. On an account that is over its new capacity, allow maintenance releases for already live site/page identities. Freeze additions, reactivations and new public routes until there is capacity. While over limit, defer slug and homepage changes that would introduce a new route. Allow withdrawal and archive. Explain why a withdrawn route cannot be republished while over limit. Keep provider event ordering, a defined entitlement grace window and reconciliation covered by tests. Domain access will have its own grace and hosted canonical fallback policy before custom domains launch.

**Success measures.** Instrument starter viewed, site draft created, first published page, second page published, repeat publish, quota reached, checkout opened and paid conversion. Record IDs, durations and result codes with appropriate access and retention. Keep private content, prompts, asset names and contact text off telemetry. For the pilot, target a first publish in under 10 minutes during guided testing and an owner completing a three-page site without engineering help. Set initial browser budgets for responsive layouts, accessibility, CLS and image-heavy routes during the foundation phase. Establish cost estimates from storage, image delivery, rendering, AI and support per active site before choosing public prices.

## 6. Portfolio coexistence and migration

1. Introduce Sites behind an account flag using additive tables and isolated routes. Existing profile and CV access remain under their current publication and ownership rules. The portfolio editor, managed portfolio permissions, public chat, old links and Fitness app receive regression coverage.
2. Add **Create a site from my portfolio** after the generic builder is stable. Use the existing legacy-conversion and public-projection code as a mapping reference. Default to eligible content from the last public website snapshot. Give owners an explicit field review if they choose to import eligible private draft content. Start with a new unpublished site, generate fresh IDs, show missing sections and preserve original page order and links where supported. Omit private CV variants, review data and other excluded fields. Current managed roles do not imply site ownership or import rights.
3. Label the import a copy. Give the owner a dated snapshot and a working link back to their original portfolio. If the owner wants one source of truth later, add an explicit published-portfolio binding with privacy checks and a projection at release time. Offer optional legacy homepage aliasing only after canonical tags, revocation, rollback and username ownership behavior have been proven. Keep the existing CV, chat and edit routes addressable on their current paths.
4. Handle exported PageForge configurations separately from portfolio conversion. Preserve supported layout regions and headings. Preview every warning and link. Stage mapped configuration as a private draft through the same quota and validation path. Reassign IDs and rebind media to owned assets or permitted URLs. A configuration-only export removes site content and sensitive or owner-specific bindings. A separately chosen content export includes authorized data and a media manifest.
5. Roll out from local disposable data to preview, then invited owners and broader availability. Keep separate flags for draft creation, publishing, billing prompts and the portfolio import. If writing is paused, offer read-only editing access and export where possible. Keep known-good live releases serving. Roll back via restoring a prior reviewed release, revoking a bad build, or closing a write flag. Review compatibility with both old and new releases before changing a schema.

### Decisions to confirm before implementation

- Choose the lead starter for the template pilot after verifying blank-site publishing. The first workflow uses generic pages and sections.
- Confirm whether Free allows five active authored pages and whether Premium should start at three sites and fifty pages per site. The limits are easy to tune before launch.
- Agree on an initial hosted URL policy, retention window and support ownership before invite-only release. Decide independently when to offer verified custom domains.

## 7. Delivery milestones

Order **JSON contracts → custom Site Builder and Page Builder with publishing → four starters and billing → new verticals and collections → AI → platform expansion**. Size each slice after the foundation experiment. Run baseline source and runtime checks before updating the November 18 task status. A route, schema or preset counts as delivered only after the corresponding owner or visitor journey works.

| Milestone | Reviewable delivery | Exit condition |
| --- | --- | --- |
| **0. JSON documents and constraints** | Inventory reusable section renderers. Define versioned site, page and section JSON, a starter section registry, revision rules and route ownership. Build a generic two-page JSON fixture. Seed 50 mixed pages to measure storage and release limits before selecting the production cap. | A generic site and distinct pages can round-trip through validation and a render fixture. Old portfolio contracts stay compatible. Record migration and measurement evidence. |
| **1. Custom Site Builder and Page Builder** | Add versioned JSON persistence with RLS, revision checks and a release service. Build blank site creation, site settings, page CRUD, home and navigation, section authoring and reorder, owner preview and explicit publication. Use text, hero and simple links or CTA as the initial section types. | A user builds Home and About from blank, adds and reorders sections, saves, reloads, previews and publishes both. Editing a section in draft leaves the prior live release intact. A second account cannot access the drafts. |
| **2. Templates and pilot** | Apply site, page and section templates through the manual builder. Add the four pilot starters, distinct layouts, media upload and public renditions, SEO, sitemap and old-slug redirects. | Owners create, customize and publish all four starters using the same editor. Regression coverage shows that a blank site can still be assembled and published through the same workflow. |
| **3. Billing and public beta** | Centralize Free/Premium limit policy, usage UI, quota writes and Stripe connection. Support oversubscription behavior, archive/restore and configuration-only export. Add account flags, reporting, rate controls, observability and support playbooks. | At the free limit, normal create, import and duplicate agree and a verified test-mode upgrade changes capacity exactly once. Downgrade tests preserve content and existing public routes. Beta release meets pilot cost and usability criteria. |
| **4. Vertical starters and collections** | Add trainer, fan page, showroom, Emlakçı, service business and event starters. Build typed entries, list/detail routes, filters, tags and pagination. Prove with a blog before enabling collection-backed products and properties. Add explicit portfolio copy and reviewed PageForge imports. | A restaurant can edit a central menu, a writer can publish an article once and see it in multiple sections, and a showroom or agent can withdraw a listing from the index and detail URL in one release. Portfolio conversion works for a disposable owner on demand. |
| **5. PageForge AI** | Reuse the assistant integration and account metering. Translate a brief into schema-constrained document proposals or targeted draft operations. Show pages, content gaps, page counts and impact before acceptance. Apply via the shared draft service. | A generated draft opens in the existing editor and can be changed immediately. A targeted change leaves other sections alone. Invalid output, cancellation, stale drafts or quota errors produce no partial edit or duplicate charge under the chosen credit policy. The user publishes explicitly. |
| **6. Platform expansion** | Verify custom domains, hosted canonical fallback, and provider limits before enabling Premium domains. Evaluate collaborations, roles and edit audit, localized sites, password/scheduled release, analytics, forms and lead inbox. Consider a separate published renderer deployment if traffic or incident isolation warrants it. | Launch each integration with its own ownership, data retention, service failure, billing and rollback checks. Promote features independently. |

### First three implementation pull requests

| PR | Proposed paths and scope | Test sequence and observable result |
| --- | --- | --- |
| **1. Site, page and section JSON contracts** | Add versioned document types and a minimal section registry in config, strict validators under `packages/lib/src/schemas/site/` and a generic two-page fixture. Use the existing region and layout modules where compatible. | The fixture validates and round-trips. Tests reject unknown kinds and versions, unsupported variants, duplicate placements, foreign IDs and oversized payloads. Run compatibility tests for `packages/config/src/pages/public-projection.test.ts` and profile schemas. |
| **2. Site, page and section persistence** | Add the additive migration, RLS, generated types, repositories, versioning and the draft save transaction. Bind thin `app/api/sites/` entries. Use provisional server-owned limits. | A page and its sections save together. Invalid sections and stale writes leave the saved draft intact. PGlite tests exercise isolation, slug uniqueness, idempotent retries and quota validation. Exercise a concurrent last-slot race on disposable hosted Postgres if the local harness uses one connection. |
| **3. Custom editors and first publication** | Add flag-gated `app/studio/sites/` and `app/s/[siteSlug]/`, a shared renderer, Site Builder, Page Builder, owner preview and live release pointer. Provide text, hero and link or CTA sections and page controls. | From a blank site, author Home and About, reorder sections, save, reload, preview and publish. Confirm both public URLs work signed out, unpublished section edits stay private and the old release is recoverable. Record mobile and second-owner cases and review legacy pages. |

Subsequent pull requests should expand the section picker, add starter families and media, then implement billing and collections. Order contract tests before behavior and split UI families by dependency. Stage a representative feature slice before expanding the catalog.

## 8. Test and release evidence

| Surface | Command or procedure | Required result |
| --- | --- | --- |
| Documents and operations | `pnpm exec vitest run --project unit packages/config/src/pages/public-projection.test.ts`, existing profile and new colocated tests | Invalid nesting, unsafe URLs, foreign IDs, stale revisions, oversized payloads and unavailable sections are handled predictably. Old profiles round-trip. |
| Database and publication | `pnpm test` plus targeted PGlite files and a disposable hosted concurrency run | Owner and anonymous policies, route uniqueness, quota exhaustion, review tokens, retries, rollback, reservation release and migration chaining are verified. |
| Styling and accessibility | `pnpm --filter storybook-app build-storybook`, keyboard walkthroughs, visual stories and automated accessibility checks on key templates | Preview and live output share composition. Phone and desktop behavior, motion settings, focus and empty content pass. |
| App and browsers | `pnpm check`, `pnpm --filter my-dev-studio build`, `pnpm test:e2e:studio` and a deployed preview smoke run | The full signed-in editor and signed-out publication journeys pass. Legacy portfolio/CV, account, and app routing continue to work. |
| Integrations and rollout | Disposable preview accounts, Stripe test mode, hosted storage checks, release and withdrawal probes | Verified end-to-end provider state, public asset treatment, cache cleanup and a measured rollback. |
| Docs and review | Dedicated `docs/testing/manual-testing.md#pageforge-builder`, relevant follow-on guides, manual index, feature inventory, homepage FAQ and product copy once available | Exact owner and visitor routes, prerequisites, expected results, test accounts and observed outcomes. Update an existing Notion task's How to test only when work is tied to that task. |

All feature and implementation checks in this plan are **Not run**. Source inspection informed the design. During implementation, run the targeted regression first, record its result, implement and retest. Use `pnpm generate:catalogs` and `pnpm check:catalogs` when package exports or components change. Record local, preview and provider evidence separately.

### Risks to resolve before launch

| Risk | Decision or mitigation |
| --- | --- |
| Page scope starts growing faster than the reusable editor | Require a builder contract and end-to-end fixture for every new section. Cap starter work to the four pilot categories until they pass. |
| Legacy website or CV privacy regresses | Additive rollout and independent routes. Keep compatibility tests and explicit import or alias actions. Inspect raw HTML, social metadata, AI context and public storage projections. |
| Draft or withdrawn content survives through cache or media | Key shared caching by release and verify invalidation. Private drafts use scoped access. Media publication and withdrawal require separate checks. |
| New tiers become expensive under media-heavy usage | Measure byte storage, delivery and image transformations. Use fair technical ceilings, per-account reservations and hosted load fixtures. |
| Template complexity limits later capability | Version documents, template IDs and published projections. Add collection and asset references through explicit migrations and adapters. |
| Website impersonation or misleading demo content | Reserve handles, report sites, support takedown and require unresolved sample destinations to be reviewed before publish. |
| Early domain, billing or AI dependencies delay basic publishing | Ship hosted URLs, manual editing and invite-only capacity first. Gate each provider feature by its own verified rollout. |

## Execution checklist

- [x] **P0.1** Reconcile the November 18 plans with the local implementation and inventory reusable renderers, layouts, export paths and fixtures.
- [ ] **P0.2** Review route namespace, ownership, document versions, quotas, release and media decisions, and measure a generic two-page prototype.
- [ ] **P1.1** Add versioned site, page and section document contracts, the registry and scoped references, and prove validation and projection boundaries.
- [ ] **P1.2** Add JSONB tables, RLS, generated DB types and atomic page and section saving with revision checks and PGlite coverage.
- [ ] **P1.3** Ship the Site Builder and Page Builder behind a flag and verify blank-site creation, section editing, reload, preview, publication, withdrawal and rollback.
- [ ] **P2.1** Verify accessible desktop and mobile authoring and expand page layouts and supported section options after the custom editor is usable.
- [ ] **P2.2** Integrate shared sections, pilot starter fixtures and template page selection.
- [ ] **P2.3** Implement media approval, navigation, canonical URLs and signed-out rendering.
- [ ] **P2.4** Write the pilot manual testing guide, update its index and run the documented pilot journeys.
- [ ] **P3.1** Enforce Free and Premium capacity at all write paths and prove concurrent last-slot behavior.
- [ ] **P3.2** Verify checkout, entitlements and downgrade behavior using Stripe test mode.
- [ ] **P3.3** Add publishing telemetry, report and withdrawal operations and a staged beta rollout.
- [ ] **P4.1** Add the five starter expansion families with corresponding fixtures and verified visitor actions.
- [ ] **P4.2** Implement collection list and detail publishing, then ship the blog, showroom and property entry types.
- [ ] **P4.3** Verify opt-in migration, PageForge import and clean export with representative legacy fixtures.
- [ ] **P5.1** Add schema-constrained PageForge AI proposals with usage accounting and apply through the manual builder’s draft service.
- [ ] **P5.2** Run mocked assistant verification and document the real provider and quota review in preview.
- [ ] **P6.1** Verify domain ownership, canonical routing and hosted fallback before enabling custom domains.
- [ ] **P6.2** Evaluate new integrations and capacity changes against actual pilot usage, cost and support evidence.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P0.1 | [Builder reuse audit](../../docs/reference/pageforge-builder-audit.md) inventories all 48 authorable sections and six layout definitions. Focused Vitest run passed 29 tests in five files, and all 19 package catalogs checked clean. |
