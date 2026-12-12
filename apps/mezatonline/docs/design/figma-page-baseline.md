# Mezatonline Figma page baseline

December 9, 2026. Source revision `88c6d4f5`. The native [Mezatonline / Public Marketplace](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2404-1161) page sits alongside the shared design system. The first handoff follows the [marketplace design contract](../../DESIGN.md) and [Design Director workflow](../../../../.agents/skills/mydevstudio-design-director/references/mezatonline.md).

## Native baselines

| Route and state | Desktop | Phone | Evidence |
| --- | --- | --- | --- |
| `/en/listing-policy`, all category groups expanded | [1440 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2404-1162) | [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2404-1240) | Local browser returned HTTP 200 at both widths. Native page includes category links, eligible review rows, documentation status and exclusions. |
| `/en/auctions`, load error | [1440 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2404-1320) | [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2404-1405) | Local browser returned HTTP 200 with the observed catalog error. Desktop shows the sidebar and phone shows its collapsed Filters trigger. |
| `/en/auctions`, Filters open | Sidebar in the default desktop frame | [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2407-1011) | Local Chromium verified the visible Close button, Escape, focus restoration, retention of filter values, and the transition to the desktop sidebar. |
| `/en/auctions/clock`, database unavailable | [1440 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2407-893) | [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2407-949) | Local browser returned HTTP 200 and rendered the source `Pilot auction` fallback. |
| `/en/sign-in`, email access | Desktop photo treatment pending | [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2409-1444) | Local browser returned HTTP 200. Native creation and dimensions were confirmed. Figma screenshot review is pending. |
| `/en/sign-in?auth=failed`, callback failure | Desktop photo treatment pending | [390 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2409-1493) | Local browser returned HTTP 200 with the observed callback error. Native creation and dimensions were confirmed. Figma screenshot review is pending. |

The frames use editable text, Auto Layout, repeated local shell and review-row instances, and shared Button, Input and Lucide icon instances. The page uses app-owned Royal Indigo color variables and Source Serif 4 as the available Figma stand-in for the app's Georgia display type. Marketplace-specific policy, bid and seller data stay in their respective app owners. Static Figma states do not establish functional filtering, accordion or auction behavior.

## Route inventory and open scope

| Category | Existing routes and owning views | Figma scope |
| --- | --- | --- |
| Browse | `/[locale]` uses [MarketplaceHomePage](../../app/views/home/marketplace-home-page.tsx). `/[locale]/auctions` uses [CatalogPage](../../app/views/catalog/catalog-page.tsx). | Catalog load-error and phone filter designs available. Home and populated, empty, sorted and filtered feed states remain open. |
| Lot and storefront | `/[locale]/auctions/[slug]` uses [LotPage](../../app/views/home/lot-page.tsx). `/[locale]/[username]` and `/[locale]/[username]/items/[item]` use [MemberStorePage](../../app/views/profile/member-store-page.tsx) and [MemberItemPage](../../app/views/profile/member-item-page.tsx). | Lot database-unavailable design available. Published seeded lot and member fixtures are needed for the populated gallery, bidding and storefront flows. |
| Access and profile | `/[locale]/sign-in`, `/[locale]/profile` and `/[locale]/[username]/edit` use [SignInPage](../../app/views/sign-in/sign-in-page.tsx), [ProfilePage](../../app/views/profile/profile-page.tsx) and [MemberStoreEditor](../../app/views/profile/member-store-editor.tsx). | Phone sign-in and callback error available. Desktop sign-in photo stack awaits upload. Profile and editor need a synthetic authenticated fixture. |
| Account and selling | `/[locale]/account/items`, `/[locale]/account/auctions`, `/[locale]/account/business-verification` and `/[locale]/account/orders/[slug]` use [SellerItemsPage](../../app/views/seller-items/seller-items-page.tsx), [AuctionSubmissionsPage](../../app/views/auction/auction-submissions-page.tsx), [SellerApplicationPage](../../app/views/seller-application/seller-application-page.tsx) and [WinnerOrderPage](../../app/views/profile/winner-order-page.tsx). | Authenticated owner states, setup, review, recovery and order visibility need fixture-backed comparisons. |
| Operations | `/[locale]/admin/auction-submissions`, `/[locale]/admin/item-review`, `/[locale]/admin/seller-review` and `/[locale]/admin/investigations` use the [admin views](../../app/views/admin). | Staff fixture needed for the appropriate roles and review states. |
| Listing rules | `/[locale]/listing-policy` composes the [listing policy views](../../app/views/listing-policy). | English dark desktop and phone baselines available. Turkish and light verification remain open. |

Four alias route entries redirect to the existing owner and need no extra page design. `/catalog` redirects to `/auctions`, `/seller-application` to `/account/business-verification`, `/seller-items` to `/account/items`, and `/stores/[slug]` to the canonical username when it resolves. The home route also redirects legacy `lot` queries to the canonical detail route.

## Open verification

- The local app served the marketplace home, catalog, lot fallback, listing policy and both sign-in states. Cloud egress returned HTTP 403 for Figma's capture script and signed upload endpoint at `mcp.figma.com`. The repository already contains homepage and desktop sign-in media. Create those image-backed frames when the upload endpoint is reachable.
- Figma returned its Professional plan tool-call limit during sign-in screenshot review. The seven preceding frames have native screenshot readback. The two sign-in frames have successful native creation and dimension readback. Render both sign-in frames when the Figma tool quota is available.
- Populated lot, storefront and account comparisons need the checked-in synthetic database fixtures. Local Supabase startup could not initialize its CLI profile directory under the read-only Cloud home. [Seeded local development](../development.md)
- The phone Filters state uses a named native dialog. It keeps one set of controls shared with the desktop sidebar. Local Chromium verified the interaction at 390 px and after resizing to 1440 px. The seeded catalog remains necessary to verify results and filter application with inventory. [Buyer catalog checks](../testing/manual/buyer-catalog.md)
- These frames use linked shared components with existing mappings. The repository Code Connect configuration discovers `packages/ui_old/src/**/*.figma.ts`. This page pass added no new shared component mappings. Publication remains pending review.
