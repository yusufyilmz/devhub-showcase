# UI quality baseline

**MT-079 · 1 December 2026**

This is the route inventory and visual baseline for the marketplace overhaul. Presentation rules stay in [DESIGN.md](../../DESIGN.md). Theme principles stay in [UI guidance](06-UI-UX-THEME.md).

## Route-to-view matrix

All 20 `app/**/page.tsx` files. Locale prefix is `/{locale}`. Marketplace and account routes share one `PageLayout`. Sign-in and admin use compact shells without the marketplace footer.

| Route | View | Relationship |
| --- | --- | --- |
| `/` | `MarketplaceHomePage` | Home. `?lot={slug}` redirects to the auction detail. |
| `/auctions` | `CatalogPage` | Approved auction feed. |
| `/auctions/{slug}` | `LotPage` | Canonical lot. |
| `/catalog` | Redirect | Keeps the query and opens `/auctions`. |
| `/listing-policy` | Listing policy sections | Category panels, exclusions, provenance. |
| `/sign-in` | `SignInPage` | Compact auth shell. |
| `/profile` | `ProfilePage` | Private account. Not the public store. |
| `/{username}` | `MemberStorePage` | Public storefront. |
| `/{username}/edit` | `MemberStoreEditor` | Owner editor. |
| `/{username}/items/{item}` | `MemberItemPage` | Public item. |
| `/stores/{slug}` | Redirect | Resolves to `/{username}` and keeps the query. |
| `/account/items` | `SellerItemsPage` | Private inventory. |
| `/seller-items` | Redirect | Keeps the query and opens `/account/items`. |
| `/account/auctions` | `AuctionSubmissionsPage` | Member auction submissions. |
| `/account/orders/{slug}` | `WinnerOrderPage` | Order, delivery, and costs. |
| `/account/business-verification` | `SellerApplicationPage` | Optional business request. |
| `/seller-application` | Redirect | Opens `/account/business-verification`. |
| `/admin/item-review` | `ItemReviewPage` | Compact admin shell. |
| `/admin/seller-review` | `SellerReviewPage` | Compact admin shell. |
| `/admin/auction-submissions` | `AuctionSubmissionReviewPage` | Compact admin shell. |

Shared surfaces are `PageLayout`, `SiteHeader`, `PageFooter`, `ShellLayout`, cards, buttons, badges, and auction cards. Header and footer are not repeated inside views.

## Before evidence

The principal before snapshot is the 24 November 2026 desktop screenshot: emerald page shell, cream still-life hero, objects weighted to the right, serif title, and five photographic category tiles. The earlier dark hero with floating objects is not the current baseline.

Live mobile, tablet, and theme screenshots were not captured in this pass.

## What already works

- Editorial still-life photography inside a rounded hero, not a floating product.
- Five image category tiles under the hero.
- One primary browse action.
- Semantic theme tokens and Light, Dark, and System appearance.
- One marketplace shell for public and account pages.

## Defects, separate from the intended style

| Observation | Status |
| --- | --- |
| Hero subtitle and secondary link crossed the photographed objects | Addressed by the hero scrim and copy panel in MT-085. |
| Mint “Real bids.” on the cream hero | Addressed by using the foreground color on that line. |
| Header search was icon-only | Addressed by the desktop search field in MT-078. |
| Contrast of hero type and category captions is not measured with a contrast tool | Open. |
| Mobile, tablet, dark, and palette screenshots are missing | Open. |
| Auction cards previously hid price and deadline until expanded | Addressed by showing status, seller, price, and end time on the card. |

## Approved direction

Use [DESIGN.md](../../DESIGN.md) sections 1–4. Two reference compositions are already drawn there: the homepage (hero, category tiles, live auctions) and the auction detail (gallery beside bid state). Do not copy Dolap’s branding. Use DevHub and Once UI only for depth, focus, and motion.

## Rollout order

1. Shared tokens and density: MT-080 and MT-084.
2. Listing media: MT-083.
3. Catalog and lot screens: MT-086 and MT-087.
4. Remaining account and admin screens after those shared pieces land.

## Scores

Scores are from source review and the November desktop screenshot, not from a measured screenshot matrix. Scale is 1 (blocking) to 5 (matches the design contract).

| Quality             | Score | Note                                                              |
| ------------------- | ----- | ----------------------------------------------------------------- |
| Typography          | 4     | Display type is limited to headlines. Body stays sans.            |
| Hierarchy           | 4     | Home, account, and storefront now separate their regions.         |
| Spacing             | 3     | Shell width is consistent. Section rhythm still varies.           |
| Responsive behavior | 3     | Breakpoints exist. Small-screen screenshots are not recorded.     |
| Motion              | 4     | Hover and focus share elevation. Reduced motion removes the lift. |
| States              | 4     | Empty, error, and disabled styles exist on the shared controls.   |
| Accessibility       | 3     | Focus rings and landmarks exist. Contrast is not instrumented.    |
