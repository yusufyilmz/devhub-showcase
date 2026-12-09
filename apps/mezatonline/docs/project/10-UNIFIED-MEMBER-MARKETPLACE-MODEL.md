# Unified member marketplace model

**Decision:** 2026-11-23 · **Status:** Decided · **Source:** [Notion product model](https://app.notion.com/p/42131f7bdb5681549d4dfe3371712be5)

> This document supersedes the mandatory seller-application and multi-store assumptions in earlier project documents. Existing implementation and migration history remain historical; do not assume they already implement this model.

## One account, one profile, one personal store

Every authenticated member may buy and sell using one account. Their canonical public URL is `/{username}`, for example `/yusufyilmaz`; the route combines their profile and personal storefront. Individual sellers and businesses use the same core flow, with additional business/identity/payout verification only where warranted. Onboarding creates a private profile/store record automatically; the member chooses a unique username before the profile becomes publicly addressable. The MVP has **one personal store per member**, not multiple independent seller stores.

The account owner can customize profile details, storefront layout, theme, avatar and cover, and add/edit/archive their own inventory. Viewers can browse publicly visible items, like items, follow/like the profile and open eligible auction details to bid. Private drafts, order details, bidder identities and verification documents are never public.

## Separate item inventory and auction publication

- Ordinary member-owned catalog inventory is distinct from auction submissions. Eligible nonrestricted listings can be shown on the member's public store without a seller application. Items requiring category or policy documentation remain restricted.
- "Send to auction" creates a reviewable auction submission referencing an existing owned item, with independently validated auction terms, category and eligibility. The public `/auctions` feed lists only approved scheduled/live auction lots from all members. An auction retains a link to its source item and the owner's `/{username}` page.
- Nonverified sellers require admin review for auction submissions. Sellers with **earned reputation verification** may skip routine manual approval for eligible, nonrestricted submissions, but automated safety checks and any mandatory legal, fraud or specialist reviews still apply. See [earned seller verification](11-SELLER-REPUTATION-AND-VERIFICATION.md).
- An account may never bid on its own item. All bids, purchase orders and auction closing remain database-authoritative.

## Routes and presentation

| Route | Owner/visitor role |
| --- | --- |
| `/{username}` | Public member profile and store; owner-only controls if authenticated as owner |
| `/{username}/edit` | Owner-only layout, profile and storefront theme editor |
| `/{username}/items/{slug}` | Public eligible item details; auction CTA when a linked auction is approved |
| `/account/items` | Private inventory CRUD, images, publication and archiving |
| `/account/auctions` | Own auction submissions and their moderation statuses |
| `/auctions` | Global approved auction feed with filters |
| `/auctions/{id}` | Approved lot detail and bid controls |
| `/admin/auction-submissions` | Authorized moderator queue for pending and flagged lots |

Implement locale-aware routing with reserved path segments and redirects from legacy `/stores/{slug}` when appropriate.

## Domain ownership and migration boundary

- `auth.users` remains identity. `profiles.user_id` owns the unique username and public identity. One personal storefront presentation is keyed by account ID (1:1).
- `catalog_items.seller_id` currently identifies the member; preserve its UUIDs and existing orders. New inventory visibility rules must not modify historical bids or settlements.
- The legacy `seller_applications` and `auction_stores` tables are migration sources; they no longer define universal permission to create items. Preserve existing data until mapped/backfilled and dependent UI and repositories are updated.
- Proposed `auction_submissions` is distinct from item moderation and the authoritative `auction_private.auctions` state. Public auction publication requires one of two _audited_ approval paths.
- Public social relationships include item likes and profile follows. Do not use social likes to calculate earned seller verification.
- RLS and server-side checks enforce all ownership and moderation actions; only whitelisted public fields may be projected. Restricted categories and KVKK/payout duties remain in force.

## Acceptance checks

1. Two ordinary members without seller applications can each create inventory and access their own profile/store.
2. Members cannot edit one another's stores or drafts; visitors see only public, eligible listings.
3. A normal member's auction request remains out of the global feed until admin approval.
4. A verified member's **eligible** submission can be approved automatically; flagged/restricted submissions still require manual or specialist review.
5. Auction publication, bidding and closing preserve existing transactional invariants. Ratings and seller verification are order-backed, not synthetic.

## Implementation map

MT-041–MT-049 cover migration, public profile, customization, inventory, auction submission, feed, likes/follows, navigation and moderation. MT-050–MT-053 cover purchase-backed reviews, reputation evaluation, fast-track integration and public trust UI.

**Rollout warning:** The linked `mezatonline-dev` Supabase project was observed (2026-11-23) to contain only the initial three pilot migrations while the GitHub repository contains later marketplace migrations. Apply and validate missing migrations in order in a disposable/local database before any hosted rollout; do not apply this spec or new schema changes directly to production.

## Open questions

Ordinary store checkout and shipping mechanics, exact definition of eligible completed sale, disputed-order review window, review edit window, username changes and future business multi-staff access remain separate decisions.
