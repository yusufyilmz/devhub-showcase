# MT-000 Marketplace data contracts

> **Current architecture amendment (2026-11-23):** This MT-000 write-up describes the historical seller-gated, multiple-auction-stores pilot. The current target is **one member profile and personal store per account**, unrestricted draft inventory ownership, separate auction submissions and earned seller reputation verification (20 eligible completed sales, >=4.5 eligible average stars, >=10 purchase-backed reviews plus good standing). Preserve this legacy contract for migration/regression purposes rather than using it as the desired product architecture. See [unified member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller reputation](11-SELLER-REPUTATION-AND-VERIFICATION.md).

The marketplace data model extends the existing pilot rather than replacing its transaction path. The initial vertical slice is seller application → verified seller → store draft → catalog draft → moderated approval → public store and approved listing. No UI is added by this foundation task.

## Entity ownership and lifecycle

| Record | Owner | Lifecycle | Read / write boundary |
| --- | --- | --- | --- |
| `auth.users` / `profiles` | User account | Supabase Auth / editable profile | Existing profile policies; not a store |
| `account_preferences` | Account UUID | One row, upserted | Account-only RLS, no anonymous access |
| `seller_applications` | Applicant UUID | pending → verified or rejected | Applicant reads; reviewer decides; no applicant status edit |
| `auction_stores` | Verified applicant UUID | draft → published ↔ unpublished | Owner sees drafts and may edit presentation; publish RPC verifies seller |
| `public_auction_stores` | Public projection | Published only | Anon/authenticated select; published configuration only |
| `catalog_items` | Seller UUID, optional store UUID | draft → pending_review → approved / rejected / changes_requested | Owner drafts and review queue; public sees approved items only in published verified stores |
| `catalog_item_reviews` | Item / moderator | Append-only review events | Existing moderation access; historical log |
| `auction_private.auctions` | Seller | scheduled → open → sold / unsold | Existing auction RPCs and approval requirements |
| `auction_private.bids` / `offer_requests` | Buyer / auction | Immutable offers and idempotency keys | `place_auction_offer` authoritative |
| `auction_private.orders` | Buyer / auction | Pilot-created purchase record | Existing protected order access; expanded payments later |
| `auction_private.outbox` | Auction event | Pending / delivered event | Existing durable closing notifications |

The database intentionally permits `catalog_items.store_id IS NULL` so older pilot records remain valid. New storefront discovery is separate from existing pilot auction discovery. A composite foreign key ensures a listing can only reference a store with the same seller. The MVP allows multiple stores for one verified seller, but does not yet support members.

## Contracts

- Store draft config: `{ layout: "classic" | "grid", accent: "indigo" | "teal" | "amber" }`. Only the owner can read and edit `draft_presentation`.
- Publication calls `set_auction_store_published(id, boolean)`: only the verified owner succeeds; publishing copies the validated draft into `published_presentation`. Revisions remain private until explicitly republished.
- Public discovery: `public_auction_stores` and approved `catalog_items` whose `store_id` belongs to a published, currently verified store. Unpublished draft settings never appear in the public projection.
- User preference: `{ locale: "en" | "tr", appearance: "system" | "light" | "dark", palette: "default" | "indigo" | "teal", profile_visibility: "private" | "public" }`. Preferences do **not** modify store appearance.
- Typed boundaries: `@mezatonline/repositories/auction-stores` and `@mezatonline/repositories/account-preferences` own Supabase calls; `@mezatonline/services/marketplace` owns input validation / orchestration. Session identity is derived by callers from `@mezatonline/auth`, and RLS still validates it.
- Listing moderation still uses `transition_catalog_item`. All bids and buy-now continue through `place_auction_offer`; no changes to order, closing, or idempotency RPCs. See the [pilot auction lifecycle](auction-lifecycle.md) for phase and offer rules.

## Delivery stages and follow-ups

1. **MT-000:** Preserve the pilot; add account preferences, multiple stores per verified seller, snapshot presentation, listing ownership FK, public publication projection and RLS tests.
2. [Profiles and preferences](https://app.notion.com/p/41f31f7bdb5681fd946ed3e342ef24ef), [Seller onboarding](https://app.notion.com/p/41f31f7bdb5681fd993fe9b6e3c5d105), and [Role scopes](https://app.notion.com/p/41f31f7bdb5681a8af57ca47e637e48d): UI, account/identity workflows and moderation administration.
3. [Listing images](https://app.notion.com/p/41f31f7bdb5681249354f820f9df865e), [moderation workflow](https://app.notion.com/p/41f31f7bdb56819a9094d884c8f565f9) and [categories](https://app.notion.com/p/41f31f7bdb568126a1e3c31ac5d84a86): ordered media, managed approvals, catalog policy and discoverability.
4. [Seller storefronts](https://app.notion.com/p/41f31f7bdb568174bd7cc18b6a3fda4c): layouts, storefront pages and publishing UI; images require an explicit published-media delivery strategy (private draft bucket remains private).
5. [Order states](https://app.notion.com/p/41f31f7bdb568155b5e8c58d402a1bb9), [moderation operations](https://app.notion.com/p/41f31f7bdb5681438ad4fee193fab4c4): immutable order amount snapshot, attempts/fulfillment/disputes, durable decisions and payment/provider integration.

## Verification and release

Run `supabase start` / local migrations, `pnpm check` and `pnpm test`. The `tests/marketplace-db.test.mjs` acceptance tests validate owner/private boundaries, two independent stores, public approval visibility and publish snapshots. Run migrations against both a fresh DB and existing pilot fixtures before hosted deployment. The hosted migration is **not** applied by this PR; record that release step separately.
