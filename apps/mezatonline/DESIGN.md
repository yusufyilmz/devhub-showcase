# Mezatonline Design Contract

> **MT-103 · 24 November 2026 · Status: canonical direction for screen work**
>
> Read alongside [existing UI guidance](docs/project/06-UI-UX-THEME.md), [marketplace layout](docs/marketplace-layout.md), [unified member model](docs/project/10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md), and [seller reputation policy](docs/project/11-SELLER-REPUTATION-AND-VERIFICATION.md). This document defines **presentation**, not auction rules, verification eligibility, or database behavior.

## 1. Design intent and reference boundaries

**Mezatonline is an auction-first, multi-category marketplace, not an antique-only catalog or an enterprise dashboard.** Show real items clearly, facilitate discovery, communicate auction state accurately, and convey credibility through evidence rather than invented claims.

| Reference | Reuse | Do not copy |
| --- | --- | --- |
| [Dolap](https://dolap.com/) | Information architecture: visible search, horizontal category navigation, contained editorial hero, photographic category tiles, discovery/product feed | Logo, brand colors, proprietary art, exact pixel layout or wording |
| [MyDevStudio / DevHub](https://github.com/yusufyilmz/devhub-showcase) | Well-finished component surfaces, transitions, responsive behavior and useful internal patterns, after local adaptation | Portfolio-specific UI, dependencies or domain logic |
| [Once UI](https://docs.once-ui.com/components/overview) ([structure](https://docs.once-ui.com/basics/structure)) | Composable blocks, interaction states, subtle motion and layout discipline | A required runtime dependency or unmodified theme |

**Current screenshot baseline (from MT-103 Notion evidence):** dark emerald surrounding page shell; bounded, generously rounded cream hero with broad antique still-life photography; dark serif headline; green/mint action; five photographic category tiles immediately below. **Preserve and refine this direction.** An earlier dark full-bleed hero with floating isolated objects is the rejected composition. In the updated screenshot, subtitle, secondary action and trust row can collide with the photographed clock/books/vase. Treat the collision as a known defect, not as an approved layout. The actual local image, mobile render and current code were not available to this document author; compare screenshot artifacts during MT-085 implementation.

### Annotated homepage composition

```text
DESKTOP (content max 1280px, page padding 32px)
┌──────────────────────────────────────────────────────────────┐
│ Utility / brand    SEARCH (prominent, flexible)     Account │
│ Categories: Clothing · Electronics · Home · Collectibles ...│
├──────────────────────────────────────────────────────────────┤
│  EDITORIAL HERO (rounded 24px; bounded, ~440px high)         │
│  ┌─────────────────────────┬────────────────────────────────┐│
│  │ H1 + subcopy            │ integrated still-life photo   ││
│  │ Main CTA / secondary    │ natural object grouping       ││
│  │ verified facts only     │ image extends to edges        ││
│  └─────────────────────────┴────────────────────────────────┘│
│ Five image category tiles (horizontal / 5 columns)           │
│ Section heading + live auction grid + See all                │
│ Category-specific discovery / recently added                │
│ Optional editorial/event spotlight when backed by data      │
│ Contextual marketplace footer                                │
└──────────────────────────────────────────────────────────────┘
```

**Mobile:** compact header with brand, search affordance and account/menu; discoverable category scroller; single contained hero; horizontal category tiles or compact 2-column grid; 2-column listing grid where imagery/labels fit, otherwise 1-column. Do not force five tiny columns. No horizontal page overflow.

## 2. Semantic tokens and theme behavior

Use _existing_ theme and Tailwind semantic variables rather than literal colors in components. Define missing aliases centrally in `packages/ui/src` styles/theme ownership after checking the actual source. These values are **targets to validate**, not an instruction to replace a functioning token system:

| Token role | Usage | Reference |
| --- | --- | --- |
| `page.bg` / `surface.base` / `surface.raised` | App canvas / cards / popovers | Emerald shell may be dark even around a cream editorial hero |
| `text.primary` / `text.secondary` | Body / supporting labels | Contrast at least 4.5:1 for ordinary copy |
| `border.subtle` / `focus.ring` | Dividers / keyboard focus | Focus visibly distinct on light and dark |
| `action.primary.bg` / `action.primary.fg` | One dominant CTA per region | Both foreground and surface accessible |
| `hero.bg` / `hero.fg` / `hero.muted` / `hero.scrim` | Banner-specific semantics | **Do not inherit mint headline color onto cream**; choose dark readable type |
| `state.live` / `state.ended` / `state.outbid` | Auction states | Always pair color with text/icon |
| `radius.card` / `radius.hero` | ~16px / 24px | Avoid inconsistent mixed corner radii |
| `shadow.card` / `shadow.lift` | Rest / hover | Soft elevation, not dramatic glow |

Appearance **Light / Dark / System** is independent from user-selectable palettes. Existing palettes in [UI guidance](docs/project/06-UI-UX-THEME.md) include Royal Indigo, Emerald, Burgundy, Graphite, Copper and Aurora; this document does not finalize the default or eliminate alternatives. Preserve persisted appearance and palette; hero-specific legibility must be tested in each supported combination. Do not hardcode emerald across layouts. For an image-based cream hero, dark ink is the default foreground, not the general page foreground.

**Spacing:** 8px rhythm; 4px micro-gap is permitted within icon/label clusters. Suggested scale 4, 8, 16, 24, 32, 48, 64, 80px. Inputs/buttons 44px minimum touch target, 48px for prominent actions. Section vertical spacing 48px mobile / 64–80px desktop. Content max 1280px; medium content max 960px; form reading column max 640px. Horizontal gutters 16px at <640px, 24px at 640–1023px, 32px at >=1024px. Use existing repo breakpoints where already defined; targets: 640, 768, 1024, 1280px.

**Typography:** preserve the product's configured family: strong editorial display/serif _only_ for campaign headlines, highly legible sans-serif for navigation, details and prices. H1 clamp 36–64px desktop, 30–40px mobile; line-height 1.05–1.15. H2 28–36px, body 16px/1.5, metadata 13–14px. Numeric bids use tabular numerals and Turkish lira formatting. Avoid text rendered over busy images or letters clipped by background assets.

**Visual system:** image-led with calm surfaces; density medium on discovery, compact only for operational tables. Cards use 4:5 or 1:1 images consistently within a grid; auction detail gallery can use 4:5/3:4 while maintaining intrinsic images without distortion. Category tile photos target 4:3 or 1:1, with caption gradient. Use a consistent icon family already installed; stroke weights around 1.75–2px. No emoji-as-icons for critical UI. Shadows only on raised/interactable surfaces; border and contrast must survive when shadows are removed.

## 3. Homepage hero: binding contract for MT-085

**Implementation layers (back to front):** rounded clipped `section` → full-bleed decorative `picture/img` with `object-fit:cover` → left-to-right theme-aware gradient/scrim → positioned content block (H1, intro, actions, optional factual supporting line). Keep content in DOM; artwork is decoration and must not behave as a live catalog item.

- **Desktop >=1024:** height approx 400–480px; radius 24px; content left 42–48% of banner with 48–64px padding; photographic interest concentrated in the **right 50–60%**. Set `object-position: 60–70% center` and tune against actual assets. Left 45% must be low-detail and readable. Title max-width ~560px; intro max-width ~440px; 16px intro-to-actions gap and 24px body-group spacing; no overlaps with photographed objects.
- **Tablet 640–1023:** min-height 380–440px; left content width ~55%; padding 32px; shift image focus right. If readable copy space cannot be preserved, switch to alternate tablet art rather than shrinking text over objects.
- **Mobile <640:** min-height ~460–540px, radius 20px, padding 24px; top copy is always readable. Prefer a separately art-directed mobile crop where objects occupy **lower/right** portion; use vertical gradient with opaque/near-opaque light text panel region. Stack CTAs and keep a minimum 16px gap. Do not crop important objects into the headline region.
- **Assets:** provide light and dark `picture` candidates or a single tested neutral photograph with independent scrims. Avoid merely applying a dark filter to the cream design. Keep same semantic foreground/background contrast; use theme-aware tokens for hero copy and buttons. Load a bounded responsive image with intrinsic dimensions/size hints to prevent CLS. Placeholder/skeleton matches hero aspect/height.
- **Editorial imagery:** broad natural composition with books, clocks, vase or relevant marketplace objects, integrated into a believable setting; **no isolated floating product on an empty field**. Do not use listing photos or imply displayed items are available to bid on. Decorative image has empty alt if copy communicates the message; meaningful foreground images get precise alt.
- **Carousel (only if multiple editorial slides are justified):** one visible slide, explicit previous/next, labeled pagination, swipe support, focus persistence and pause control if auto-advancing. Do **not** auto-advance while hovered/focused or under reduced motion. Avoid carousel by default for a single editorial message. Persist CTA routes per slide; ensure no auto-rotation hides critical information.
- **Truthfulness:** never fabricate user counts, sales, bid volumes, verification status, testimonials or guarantees. A “Verified buyers” trust row is not permitted unless tied to a real policy and verified evidence; remove it otherwise.

**Contrast acceptance:** minimum 4.5:1 for body/button text and 3:1 for large display text; test foreground/scrim together at actual image crops in both modes. Mint on cream is not automatically readable. Test hover, focus and image-loading failure states.

## 4. Cross-page patterns

| Page area | Composition and hierarchy |
| --- | --- |
| Shared PageLayout | Brand + prominent search + category rail; optional contextual secondary nav; main landmark; relevant footer. Integrate existing PageLayout work from MT-078 rather than duplicating header/footer. |
| Homepage | Editorial hero → five photographic category tiles → live auctions → additional discoverable inventory → optional event spotlight → footer. Only show an auction as live based on authoritative data. |
| Catalog/search | Query + filter/sort toolbar → result count → responsive item grid; query and filter state clear, URL-compatible and keyboard accessible; mobile filters in accessible drawer. |
| Auction/product detail | Breadcrumb → gallery → title, condition, seller → **bid amount and time remaining** → primary Place Bid / eligible Buy Now → fee/shipping detail → item details and policies; sticky mobile bid CTA if it does not hide content. Server is bid authority. |
| Public member profile/store `/{username}` | Member identity, purchase-backed reputation when available, follow action, eligible inventory and auction tabs, about section; private data excluded; distinguish verified reputation from item authenticity. |
| Account/private dashboards | Personal bid/activity/orders/favorites and privacy controls; concise status rows, clear empty states; no ornamental marketplace hero. |
| Sign-in / onboarding / listing forms | Narrow 560–640px reading width, persistent labels, inline errors and progress cues, no fake reassurance; protect focus on submission outcomes. |
| Admin/review | Functional tables and review panels, evidence preview, clear approve/reject confirmation and audit context; no excessive animation or decorative imagery. |
| Policy/legal content | Comfortable reading measure and headings, updated notices, transparent fee and verification language; footer navigation on public pages. |

**Auction detail annotated example**

```text
DESKTOP: breadcrumb
┌─────────────────────────────┬────────────────────────────────┐
│  Main photo + thumbnails    │ Item name / condition         │
│  (maintain media ratio)     │ Seller and grounded trust     │
│                             │ Current bid · time remaining  │
│                             │ [PLACE BID] [Buy Now if valid]│
│                             │ Fee / shipping disclosure    │
└─────────────────────────────┴────────────────────────────────┘
Below: description / provenance evidence / delivery / rules
MOBILE: breadcrumb → gallery → title/seller → live bidding state →
fees and CTA → tabs; optional sticky CTA above safe-area inset
```

Do not change authentication, authorization, published-item gating, bid acceptance, idempotency, order handling or verification rules as part of this presentation contract.

## 5. Reusable component and route ownership

Canonical owners: `app/[locale]/.../page.tsx` handles locale, session, data loading and server actions; `packages/ui_old/src/views/<feature>/` owns presentation; `packages/ui/src/layout/` owns PageLayout/Header/Footer/ShellLayout; `packages/ui_old/src/components/` owns UI primitives; `packages/i18n` owns EN/TR copy. Reuse established `@mezatonline/ui` exports from app, **relative imports within UI package**. Inspect [UI catalog](packages/ui/CATALOG.md), [route/view reference](.agents/skills/developing-mezatonline/references/route-and-views.md), and [Once UI local guidance](.agents/skills/developing-mezatonline/references/once-ui-design.md) before adding variants.

The current 20-route inventory, alias redirects, and visual scores are in [UI quality baseline](docs/project/ui-quality-baseline.md). Preserve those redirects. Coordinate with the shared PageLayout rather than creating a second header or footer.

## 6. Interaction, responsiveness, localization and resilience

- **Hover:** cards may lift 2–4px, images scale at most 1.02–1.04, shadows soften and interactive caption/arrow states appear. Transitions 160–240ms ease-out; no permanently animated cards. Whole-card clickable area must not swallow separate favorite controls.
- **Focus:** visible 2px ring with offset; keyboard activation equivalent to click. Do not rely on hover to reveal crucial metadata. Touch devices receive stable visible actions.
- **Motion:** use Framer Motion only where it improves comprehension; section reveal opacity/translate ~8–16px over 250–350ms; modest stagger <=60ms. Avoid layout shift or springy bidding price motion. Never animate a bid confirmation in a way that implies acceptance before server response.
- **Reduced motion:** honor `prefers-reduced-motion: reduce` (disable transforms, parallax and autoplay; preserve instant state changes). Disable entrance effects for assistive or print contexts as appropriate.
- **Skeleton:** reserve the eventual image and text geometry. Card placeholders align to real media ratios; no layout jumping during countdown or request refresh.
- **Empty:** clear descriptive message, truthful zero result/count, one useful next action (e.g. clear filters). **Error:** actionable failure text, retry where safe, preserve in-progress form data; retries of bid/order actions remain server-idempotent.
- **Bid state:** countdown is derived from authoritative server time and visibly labeled. Distinguish pending, accepted, rejected, outbid, ended and disconnected in text; realtime messages are not the final authority.
- **EN/TR:** all labels and alt text use existing message catalogs, with longer Turkish translations tested for wrapping. TRY amounts and dates use locale-aware formatters; avoid copying English strings into components. Support 200% text zoom, 320px width and OS large fonts.

## 7. Review and definition of done

Before implementation approval, capture and label four examples for **homepage** and four for **auction detail**: mobile/light, mobile/dark, desktop/light, desktop/dark. Also inspect tablet at ~768px. Review against the original floating-art screenshot, the updated cream-hero screenshot and the new captures; do not claim screenshot review from the written baseline alone.

**Screenshot/Playwright matrix:** 375×812 mobile, 768×1024 tablet, 1440×900 desktop; each supported appearance mode, default palette and at least one alternate palette. Validate light/dark hero assets, 320px edge case, keyboard focus, touch category navigation, hover alternatives, skeleton/loading and error states, reduced motion, EN/TR, and no horizontal overflow.

**Pass criteria:**

1. Header search is prominent; categories remain accessible and five current image tiles have responsive treatment.
2. Hero remains a contained rounded banner with image **behind** all copy, right-hand photographic focus, protected left text region and accessible contrast.
3. No photographed object collides with title, subtitle, CTA or factual footnote in desktop/tablet/mobile crops.
4. Auction cards expose item, price, status and timing accurately; no invented trust/bid claims.
5. PageLayout, tokens and reusable component owners are consistent; no duplicate proprietary reference assets.
6. All actual routes, including legacy redirects, are inventoried, and current access/transaction behavior remains unchanged.
7. `pnpm check:links`, `pnpm check:docs`, `pnpm check`, `pnpm test`, and relevant Playwright visual checks pass in a real checkout (report missing prerequisites, never silently claim green).
8. Any updated screenshot/visual snapshots are reviewed in the PR at mobile, tablet and desktop.

### Source/reference status

The current/older screenshot comparison above is grounded in the description attached to [MT-103](https://app.notion.com/p/42131f7bdb568136ab3fe0362dc3d49b). Exact live page inspection, full 20-route inventory, rendered crops and CI outcomes require checkout/browser verification before marking the complete task done. The existing [UI guidance](docs/project/06-UI-UX-THEME.md) remains authoritative for product principles and theme options; this file provides more specific execution measurements.
