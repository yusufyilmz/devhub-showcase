# Mezatonline — Closed Pilot and KPI Plan

> **Terminology:** 'Active pilot seller' means a member selling eligible items; 'earned Verified Seller' means the distinct reputation badge derived from settled orders and genuine reviews. A member can participate in a pilot before meeting the badge thresholds. See [PRD v1.0 proposal](01-PRD.md) and [P0 acceptance matrix](12-MVP-ACCEPTANCE-MATRIX.md). **Added pilot trust KPIs (2026-11-23):** eligible completed sales by member, eligible verified-purchase review coverage, average eligible stars, count of reputation-verified profiles, badge grant/revocation rate, fraudulent review and refund rate, percentage of auto-approved eligible auction submissions, and moderation overrides. Test the 20 sales / 4.5 stars / 10 reviews thresholds with genuine transactions; keep manual approval when required infrastructure is not operational. See [canonical member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller verification policy](11-SELLER-REPUTATION-AND-VERIFICATION.md).

## Pilot objective

Validate the end-to-end feasibility and value proposition of a trustworthy auction with real sellers and buyers.

## Scope

- Target **5–10 active pilot sellers** (earned reputation verification is not mandatory for the initial cohort).
- Initial goal **50–100 approved items**; count may vary with partner participation.
- Invited buyers, restricted categories and time period.
- Prioritize transaction trust and operations; growth advertising follows the pilot.

## Seller interview questions

1. Where and how do you currently run auction sales?
2. How much effort goes into descriptions, photography, pricing and delivery?
3. What commission and payout waiting period would be reasonable?
4. What is your biggest problem: buyer reach, payment collection, returns, fake bids or transportation?
5. Why would you use or avoid an online platform in addition to existing channels?
6. How many items could you allocate to the first pilot?

## Buyer interview questions

1. Where do you participate in auctions?
2. What do you check regarding authenticity, pricing, delivery and seller trust?
3. What must you see before bidding real money in an online auction?
4. Do you prefer Buy Now or timed bidding?
5. Which notifications are useful and which are annoying?

## Metrics

| Metric | Definition | Source |
| --- | --- | --- |
| Active pilot sellers | Sellers publishing at least one approved item in the pilot | Seller + product |
| Listed products | Approved items that are live, scheduled or completed | Product |
| Bid participation rate | Auctions receiving at least one valid bid / total auctions | Auction + bid |
| Auction sale rate | Auctions with successful, confirmed sale / completed auctions | AuctionResult + order |
| Payment completion | Winning orders paid / orders awaiting payment | Payment |
| GMV | Total item value of completed sales | Completed orders |
| Commission revenue | Commission earned after refunds | Settlement |
| Repeat buyer rate | Buyers bidding in more than one auction / all active buyers | Bid |
| Auction close accuracy | Auctions finalized correctly and on time | Auction job logs |
| Dispute rate | Disputed transactions / all completed transactions | Dispute |

## Go / No-go checklist

- [ ] Legal item/seller/payment processes approved.
- [ ] Concurrent bidding and closing consistency demonstrated in tests.
- [ ] Payment and delivery flows operational for real transactions.
- [ ] Operational owners assigned for fake bids, damage and refunds.
- [ ] Seller/buyer support channels established.
- [ ] Monitoring, incident and recovery processes defined.

## Retrospective template

**What went well:** ...  
**What failed:** ...  
**KPI variances:** ...  
**Seller feedback:** ...  
**Buyer feedback:** ...  
**Decisions for next release:** ...
