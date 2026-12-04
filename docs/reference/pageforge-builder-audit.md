# PageForge builder reuse audit

**Task** [PFG-001](https://app.notion.com/p/42831f7bdb568156be07e60d5d0b291e) **Baseline** `08020b52474f5f205e81e4b4bbe873c080ee1047`

This audit maps the existing portfolio section system to the proposed manual Site Builder and Page Builder. See the [PageForge plan](../../.agents/plans/2026-11-30-mydevstudio-pageforge-plan.md) for delivery order and the [PageForge section migration map](pageforge-section-migration.md) for the upstream components and integration limits.

## What the November 18 plans delivered

| Earlier work | Evidence in the checkout | Builder decision |
| --- | --- | --- |
| Section spacing and shared presentation | [SectionFrame](../../packages/ui/src/sections/section/section-frame.tsx), [SectionPresentation](../../packages/ui/src/sections/section-presentation/presenter.tsx), and the [spacing inventory](section-layout-inventory.md). | Reuse frame and token-based spacing. Let the page stack own gaps between sections. Check sections with bespoke margins when composing a page. |
| Versioned page documents and legacy conversion | [Page types](../../packages/config/src/pages/types.ts), [layout regions](../../packages/config/src/pages/layouts.ts), [legacy conversion](../../packages/config/src/pages/legacy.ts) and [document validation](../../packages/lib/src/schemas/page/document.ts). | Reuse layout IDs, region rules and validation patterns. Build separate site, page and section documents for PFG-003. The existing `PortfolioSiteDocument` is optional profile JSON, with profile references and profile-wide limits. |
| Portfolio publication projection | [Builder projection](../../packages/config/src/pages/public-projection.ts) and [portfolio projection](../../packages/config/src/portfolio/public-projection.ts). The projection filters unpublished pages, invisible placements and unreachable profile content. The CV has a separate projection. | Reuse the allowlisting and reachability approach for generic site releases. Keep the existing portfolio and CV projection paths during migration. |
<!-- | Six layout shells, shared page rendering and editable multi-page sites | The layout IDs and region validation exist. The [public username route](../../apps/my-dev-studio/app/%5Busername%5D/page.tsx) still dispatches to the Engineer or portfolio renderer. The [November 18 implementation plan](../../.agents/plans/2026-11-18-page-builder-implementation.md) leaves the generic shells, shared page renderer, editor operations and multiple public pages open. | Render Flow and Split Scroll in PFG-006, then connect the manual editor and generic publication in PFG-007 through PFG-010. Add other layouts where starters need them. | -->
| Presets, full-page imports and assistant edits | The app has profile-based section templates and a PageForge section converter. The [November 18 design](../../.agents/plans/2026-11-18-page-builder-design.md) also describes full-page presets, page import and assistant operations as later work. | Prove blank-site composition first. Apply site, page and section templates through the same document and draft operations as the editor. Add AI generation after the manual editor and its write boundary work. |

## How reuse works

The registry has 48 authorable section types, each paired with a renderer and editor. The existing path is the [authorable type and variant registry](../../packages/config/src/sections/authorable-sections.ts), [section editors](../../packages/ui/src/sections/editors/editors.tsx), [Zod section schema](../../packages/lib/src/schemas/section/index.ts) and [renderer dispatch](../../packages/ui/src/sections/renderers/renderers.tsx). The UI exposes shared sections via `@shared/ui/sections` and portfolio editor controls via `@shared/ui/section-editors`. The lib exposes the converter as `@shared/lib/pageforge-import` and the section template contract as `@shared/lib/section-templates`. See the [UI exports](../../packages/ui/package.json) and [lib exports](../../packages/lib/package.json).

### Representative trace

1. The registry defines `gallery-grid` and its permitted renderers. The gallery editor updates a validated `CustomSection` with ordered items and gallery settings.
2. [LiveSectionPreview](../../packages/ui/src/sections/live-section-preview/live-section-preview.tsx) supplies a draft or fixture to [CustomPortfolioSection](../../packages/ui/src/sections/studio/custom-portfolio-section.tsx). That component dispatches to [GalleryGridSection](../../packages/ui/src/sections/gallery-grid-section/GalleryGridSection.tsx). The gallery can use grid, masonry, carousel or cards.
3. The portfolio public route loads the publication snapshot before rendering. [RegisteredSections](../../apps/my-dev-studio/views/published/RegisteredSections.tsx) resolves data against that projected profile and uses the same custom section renderer. Project bindings filter private projects through [resolveSectionSource](../../packages/config/src/sections/section-source.ts).
4. A generic site can reuse the gallery presentation and lightbox after validating owned-asset references and producing the renderer input from the site's release. Recheck image captions, alt text, focus return and withdrawal with a signed-out browser. The portfolio fixtures cover the earlier path.

## Page layouts and section variants

| Page layout ID | Supported regions | Proposed use |
| --- | --- | --- |
| `flow` | Header, hero, main, footer | First release. Single column pages and printable menus. |
| `split-scroll` | Header, hero, main, aside, footer | First release. Side-by-side composition on wide screens and readable document order on phones. |
| `cover` | Header, hero, main, footer | Template pilot. Image-led product and restaurant introductions. |
| `gallery` | Header, hero, main, footer | Template pilot. Media-first pages and showcases. |
| `editorial` | Header, hero, main, aside, footer | Articles and collection detail pages. |
| `split-sticky` | Header, hero, main, aside, footer | Follow after sticky sidebar, focus and narrow-screen behavior are proven. |

Page layout selects a shell and the allowed regions. Section variants control presentation inside a placement. Examples include centered and cover heroes, regular and bento features, accordion or split FAQs, and card or comparison pricing. Portfolio Experience has timeline, list, cards, accordion and tabs via the [portfolio renderer registry](../../packages/config/src/sections/section-registry.ts). The [generic placement contract](../../.agents/plans/2026-11-30-mydevstudio-pageforge-plan.md#versioned-json-documents) keeps section content independent from variant, width, surface and region. Test that switching variants preserves authored data and switching page layouts leaves every placement reachable.

## Section inventory for generic sites

The classifications below cover all current authorable registry IDs. Every row uses the editor and renderer registries above. The [section library test](../../packages/ui/src/sections/section-library.test.tsx) builds editor and render fixtures for the whole registry. The [preview catalog fixtures](../../packages/ui/src/sections/live-section-preview/preview-examples.ts) and [upstream import fixture](../../tools/test/fixtures/pageforge-sections.json) provide starting data.

| Classification | Registered IDs | Generic site boundary and missing coverage |
| --- | --- | --- |
| Reuse presentation | `accordion`, `awards`, `clients`, `cta`, `faq`, `features`, `heading`, `how-to`, `legal-text`, `quickstart`, `stats`, `tabs`, `team`, `testimonials`, `text`, `custom` | Reuse shared components and normalize approved authored fields. For PFG-006, start with text, hero and CTA or link. Verify the site's projected content, heading hierarchy, allowed variants and placement order before exposing another type in the picker. |
| Adapt profile data | `about`, `about-hero`, `hero`, `profile`, `projects`, `services`, `studies`, `technical-skills`, `timeline`, `work-experience` | Supply site-owned content to shared renderers. Preserve explicit privacy checks for any later opt-in portfolio source. Exercise plain authored and bound data separately. |
| Adapt actions, anchors or media | `calendar-link`, `contact-form`, `contact-info`, `gallery-grid`, `instagram`, `map`, `newsletter`, `pinterest`, `showcase`, `social-links`, `table-of-contents`, `video`, `youtube` | Resolve owned media, page links and visible anchors within the release. Validate action URLs. The existing contact form opens an email client, newsletter points to an external subscription page, and calendars link to external destinations. Verify keyboard behavior and anonymous media access. |
| Extend structured data | `blog-page`, `careers`, `menu`, `plans`, `posts-grid`, `pricing`, `property`, `shop-items` | Reuse display components. Add per-kind fields as needed for currency and prices, menu categories and dietary labels, and collection listing or detail pages. Verify missing versus zero prices, active status, filters and withdrawal across every embed and route. |
| Defer until a site use case exists | `dashboard` | The portfolio component and editor are implemented. Require approved inputs and a public projection test before enabling it for generic sites. |

Nine catalog entries are view-only examples. The keys are `about-me`, `cv`, `education`, `experience`, `languages`, `portfolio-projects`, `referrals`, `skills` and `summary`. Keep these out of the generic insertion picker until each has a site editor, renderer inputs and publication rules. For example, an eligible portfolio CV can be linked from the pilot with existing authorization.

## Starter readiness

| Starter | Reuse | Missing capability |
| --- | --- | --- |
| Portfolio | Hero, About, Projects, Experience, Contact and existing CV links | Standalone profile-section inputs, site navigation and an authorized CV link. |
| Product launch | Hero, Features, Pricing, FAQ and CTA | Site-editable offer data, responsive pricing and approved purchase destinations. |
| Photo gallery | Gallery, masonry, carousel, Showcase and lightbox | Owned media, captions and alt text carried through the release. |
| Restaurant and QR menu | Menu, Map, Contact Info and Calendar Link | Typed categories, currency, prices, dietary labels and hours, a print layout and a stable QR URL. |
| Blog, showroom and real estate | Blog Page, Posts Grid, Shop Items, Property and Gallery | Typed collections, list and detail routes, filters and consistent withdrawal. |
| Trainer, fan and service | Services, Timeline, Testimonials, Social Links and Calendar Link | Program or event fields as needed, booking links and appropriate empty states. |

The [PageForge converter](../../packages/lib/src/services/portfolio/pageforge-import.ts) collects blocks from supported containers into a validated section template with warnings. It supplies useful section adapters and fixtures. Full-site import still needs to reconstruct page boundaries, layouts, placements, references and site navigation, then show the owner a reviewed diff. Keep the importer writing through draft operations so imported content has the same privacy and capacity rules as manual authoring.

## Verification and handoff

Run the focused portfolio and schema checks from the repository root.

```sh
pnpm exec vitest run --project unit \
  packages/ui/src/sections/section-library.test.tsx \
  packages/ui/src/sections/live-section-preview/section-catalog.test.tsx \
  packages/lib/src/schemas/page/document.test.ts \
  packages/config/src/pages/public-projection.test.ts \
  apps/my-dev-studio/views/published/RegisteredSections.test.tsx
```

The checks exercise the existing renderers, editor fixtures, PageForge conversion, catalog, page validation and portfolio projection. PFG-010 owns browser evidence for blank-site creation, the generic editor, responsive preview, signed-out publication and withdrawal. PFG-002 owns the route and release decisions and the sizing fixture. PFG-003 owns the generic document contracts.
