# Mezatonline — Roadmap and Milestones

**Baseline:** November 24, 2026 · **Status:** Proposed pending product-owner acceptance  
**Canonical scope:** [PRD v1.0 proposal](01-PRD.md) · [P0 coverage and release gates](12-MVP-ACCEPTANCE-MATRIX.md) · [unified member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) · [earned seller reputation](11-SELLER-REPUTATION-AND-VERIFICATION.md)

> Milestones are dependency- and evidence-based; no fixed dates are promised. Historic Done/In review statuses in Notion are implementation tracking, not verification of merged code, hosted migrations, customer settlement, or legal approval.

## Phase 0 — Rules and trust prerequisites

**Deliver:** Reviewed PRD v1.0, published open-decision register, legal/category review plan, buyer/seller terms, price/fee/tax policy, pilot seller interviews, accountable operational owners. **Tasks:** MT-010, MT-035, MT-037, MT-062, MT-064, MT-067.  
**Exit:** Product owner signs off auction rules; counsel identifies permitted restricted categories and consumer-commerce requirements. Legal outcomes outside engineering remain independently owned.

## Phase 1 — Universal member and inventory foundation

**Deliver:** One buyer/seller member account and `/{username}` store, public/private profile boundaries, owned inventory and two-level taxonomy, likes/follows, storefront theme and customization, identity permissions and seller moderation. Seller application is **not** required for ordinary eligible inventory; seller applications/multiple stores are legacy migration sources.  
**Tasks:** MT-001–015, MT-041–049, MT-055, MT-056, MT-064.  
**Exit:** Two ordinary members create and manage distinct stores and inventory without seller applications; unauthorized edits/data disclosures fail; protected items do not publish; migration/backfill tests pass on local and staging.

## Phase 2 — Moderated auction lifecycle and safe bids

**Deliver:** Item-to-auction submission, manual moderation (with optional safe reputation fast-track), public approved global feed, transactional bids, anti-self-bidding, realtime state, server-time extensions, deterministic close, operator controls and rate limits.  
**Tasks:** MT-016–023, MT-049, MT-052, MT-056, MT-057, MT-061, MT-062.  
**Exit:** Concurrent bids and close races pass DB-backed tests; authoritative server states match UI; the 2-minute extension with 10-minute overall cap is displayed and tested; no pending/flagged auction appears live. Final Buy Now/reserve policy is approved before enabling real-money auctions.

## Phase 3 — Settlement, safeguards and operational readiness

**Deliver:** Authoritative order lifecycle, licensed marketplace payment collection/payout integration, duplicate webhook prevention, fee/shipping/tax breakdown, fulfillment/disputes/refunds, transactional email, independent marketing consent, operations queue, KYC and privacy/retention workflows.  
**Tasks:** MT-025–029, MT-033–036, MT-055, MT-058–065, MT-069.  
**Exit:** Real provider contract signed and provider/checkout/payout/refund flows verified in appropriate staging; consumer notices and tax treatment signed off; authorized staff complete shipping/damage/chargeback exercises; backups/restore and alerts rehearsed. **Simulated checkout never satisfies this gate.**

## Phase 4 — Controlled private pilot and launch decision

**Deliver:** 5–10 pilot sellers (not necessarily earned-reputation verified), approximately 50–100 eligible items, invited buyer cohort, measured auction-to-payment journeys, support procedures, fraud and close-job monitoring, go/no-go record.  
**Tasks:** MT-037–038, MT-063 and every blocking P0 item in the [acceptance matrix](12-MVP-ACCEPTANCE-MATRIX.md).  
**Exit:** Product, legal, finance/payments, trust/ops and engineering each record explicit approval against the release gate checklist. Separate **simulation pilot** from **real-money pilot** approvals. No broad acquisition campaign until reliable transactions and dispute handling are demonstrated.

## Phase 5 — Earned reputation and optional experience expansion

**Deliver:** Genuine purchase-backed buyer reviews, continuously evaluated seller reputation (20 eligible completed sales, >=4.5 unrounded average, >=10 eligible reviews, good standing), truthful badge and trusted-fast-track enforcement when orders are independently settled; optional event following, timed premium 60-minute auctions, marketing/push preferences, polished motion and notifications.  
**Tasks:** MT-050–053, MT-030–032, MT-066, MT-070–077, MT-079–102.  
**Exit:** Badge cannot be self-set or fabricated; refunds/reversals revoke future fast-track; specialist review still overrides any badge. Optional events are measured separately and never block an otherwise approved manual auction pilot.

## Phase 6 — Post-MVP discovery

Proxy bidding (MT-024), premium-event optimization (MT-039), B2B auction-house software (MT-040), livestreaming, AI appraisal, and native mobile are separate opportunities requiring new product decisions and safety review.

## Dependency and release-gate matrix

| Gate | Main tasks | Must be true before real-money pilot | Owner |
| --- | --- | --- | --- |
| Canonical member ownership | MT-041–049, MT-055, MT-056 | Migrated schema, ownership/RLS, bidder eligibility pass staging checks | Engineering + trust |
| Bid/close correctness | MT-016–023, MT-057, MT-061–062 | Concurrency, idempotent close, operator controls and signed terms tested | Auction engineering + product |
| Legitimate catalog | MT-010, MT-035, MT-064 | Protected categories/documentation and exclusion decisions signed | Trust + qualified legal reviewer |
| Financial movement | MT-025–028, MT-058 | Licensed provider, reconciled payout/refund ledger, disclosed costs and terms | Finance + provider + legal |
| Private and reliable operations | MT-029, MT-033–036, MT-059–060, MT-065 | Support ownership, notifications, alerting, recovery and privacy processes verified | Operations + security |
| Pilot execution | MT-037–038, MT-063 | Invited cohort, genuine KPI denominators, full rehearsal and documented go/no-go | Product + operations |

## Rollout safeguards

1. Reconcile the known hosted Supabase migration drift (MT-055), then test forward-only migrations and legacy-store backfill in disposable/local DB and staging. Do not reapply or rewrite historical migrations or deploy changes to production without independent authorization.
2. Use feature gates for seller reputation and trusted fast-track until completed-settled orders, fraud controls and reviewed identity/payout screening are authoritative. Manual auction moderation remains the safe fallback.
3. Treat terms approval, consumer-law analysis, regulated product clearance, provider contracts, payout reconciliation and operational sign-off as separate blocks from CI/PR status.
4. Review the [Notion board](https://app.notion.com/p/41f31f7bdb56805883b1f3c045dd5e1c?v=41f31f7bdb5680f19f05000c2836d88e) and [MVP matrix](12-MVP-ACCEPTANCE-MATRIX.md) together at each release decision; archive date-stamped evidence rather than rewriting old completion records.
