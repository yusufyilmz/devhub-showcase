# Seller reputation and earned verification

**Decision:** 2026-11-23 · **Status:** Decided · **Source:** [Notion seller trust specification](https://app.notion.com/p/42131f7bdb56814b93c6e0cdb32569d4)

## Qualification: all conditions required

| Measure | Initial threshold | Source |
| --- | --- | --- |
| Eligible completed sales | **At least 20** | Finalized, nonreversed order records |
| Average buyer rating | **At least 4.5 / 5** | Unrounded average of eligible 1–5-star reviews |
| Verified-purchase reviews | **At least 10** | Unique eligible order-backed seller reviews |
| Good standing | **Required** | Fraud, disputes, category, KYC/payout and trust holds |

Store thresholds centrally in a _versioned policy_ (`min_completed_sales=20`, `min_average_stars=4.5`, `min_eligible_reviews=10`). An average of 4.49 never passes by display rounding. Having no reviews never passes, even with 20 sales. The badge represents **earned seller performance**, not formal identity verification or an authenticity guarantee.

## Buyer review contract

Only the buyer on an eligible _completed and settled_ order may review that order's seller. Rating is an integer **1–5** with optional text; allow only one active rating per eligible order. Bids, unpaid/cancelled purchases, reviews by the seller, unrelated accounts and repeated rating submissions do not count. Refunds, chargebacks and fraudulent/collusive transactions can invalidate previous eligibility. Keep an auditable moderation and dispute trail. Never expose private buyer/payment/order metadata in public review projections.

## Continuous evaluation

After each eligible completed sale, review creation/edit/removal, refund, chargeback, appeal or fraud decision, recompute from authoritative eligible transactions; periodic reconciliation guards against lost events. Persist policy version, input counts, unrounded rating average, prior/new status, trigger and reason in an append-only audit log. Status is derived and server-controlled, never a client profile toggle. Losing eligibility revokes the badge and **future** fast-track, without modifying valid past bids or settled orders.

## Auction publication privilege

- **Not yet verified:** normal auction submission is queued for manual moderator review.
- **Verified Seller:** a new eligible submission may be approved/scheduled without routine human seller-level review, only after server-side category, legal, prohibited-item, fraud, sanctions and identity/payment prerequisites pass.
- **Flagged or restricted item:** still needs relevant moderation/specialist sign-off regardless of seller badge.
- The authorization and policy snapshot must be recorded at submission, with atomic server-side verification, safeguards against stale status and idempotent retries.

## Public UI

The user's `/{username}` profile shows completed sales, average eligible seller stars, number of verified-purchase reviews, and an accessible Verified Seller icon only when reputation verification is current. Show clear explanation of what the badge means; distinguish identity/business verification. Provide an owner-only progress view without inventing ratings for unrated users.

## Data boundaries

- `seller_reviews`: order ID, buyer ID, seller ID, item ID, stars, optional review, moderation state and timestamps; uniqueness per order.
- `seller_reputation`: seller ID, qualifying sales count, review count, sum/average, derived status, evaluation and policy version.
- `reputation_decision_log`: immutable state transitions and evaluation inputs.
- Auction submission records store moderation route (`manual`, `trusted_auto`, `flagged_review`) and decision reason.

**Security:** RLS on exposed relations. Review eligibility must check authoritative order state and seller/buyer IDs; never let clients write reputation aggregates or verification status. Self purchases never qualify. Administrators can exclude flagged purchases, moderate reviews and place reputation holds with an audit reason.

## Acceptance tests

- Exactly 19 sales, 4.9 stars, 10 reviews: **not verified**.
- Exactly 20 sales, 4.49 stars, 10 reviews: **not verified**.
- Exactly 20 sales, 4.5 stars, 9 reviews: **not verified**.
- Exactly 20 sales, 4.5 stars, 10 eligible reviews and good standing: **verified**.
- Duplicate review attempts do not inflate counts; refunded/fraudulent sales and invalidated reviews trigger recalculation and can revoke verification.
- Verified seller auto-approval never overrides a restricted/flagged item.
- After status revocation, subsequent auction submissions use manual review.

## Delivery and rollout

MT-050 (order reviews), MT-051 (evaluation), MT-052 (auction fast-track), MT-053 (badge UI) depend on completed payment/order semantics (MT-025–028), the unified member foundation (MT-041–049) and safe migration rollout. The pilot must not fake ratings or badges in production. Evaluation window, review edits, appeal process and disputes are open policy refinements.

The pilot checkout records simulated payments. Reviews and reputation use completed orders with provider settlement records. The payment and fulfillment integrations supply those records before live use. Trusted auction approval also requires current seller and item screening records. When a screening record is unavailable or expired, the submission enters the review queue.
