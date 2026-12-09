# Mezatonline — Product Requirements Document (PRD)

**Version:** 1.0 (proposed baseline; product-owner sign-off pending)  
**Updated:** November 24, 2026  
**Market:** Türkiye  
**Platform:** Responsive web, mobile-first  
**Release target:** Controlled private pilot, then compliant real-money launch

> **Source of truth:** This PRD incorporates the decided [unified member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller reputation policy](11-SELLER-REPUTATION-AND-VERIFICATION.md), which supersede older application-first and multiple-store assumptions. It is a **requirements baseline**, not proof that code is deployed, hosted migrations are current, or legal/provider sign-offs are complete. See the [MVP acceptance matrix](12-MVP-ACCEPTANCE-MATRIX.md) for task coverage and release gates.

## 1. Vision, principles and scope

Mezatonline connects collectors and ordinary members to discover, sell and buy items through personal storefronts and moderated online auctions. Every member is a potential buyer and seller; auctions add transparent, server-authoritative bidding and settlement. Initial supply can include antiques and collectibles as well as permitted clothing, electronics, and home goods.

The product must be **trustworthy** (evidence, safety review, privacy), **simple** (clear discovery and costs), **fair** (transactional bidding), and **transparent** (published auction rules, delivery, taxes, fees, disputes). No simulated payment, order, rating, review, badge, or test-only auction should be presented as an independently verified real-money outcome.

## 2. Member and access model (P0)

- **One account:** An authenticated member can buy and sell from the same identity without a mandatory seller application for ordinary eligible inventory. Business verification or KYC/payout checks remain additional conditional requirements, not a second account type.
- **One profile/store:** Every member has one account-owned personal profile/store, publicly addressable as `/{username}` after choosing a unique username. The private default applies to incomplete or undisclosed profiles.
- **Owner controls:** Owners can edit their own profile, storefront layout, palette, avatar/cover, and item inventory. Other users cannot edit drafts, identity data, payments, or orders.
- **Public interactions:** Eligible public items can receive likes; members can follow public member stores. Private purchases, bids, identity documents, contact information and account preferences remain private unless deliberately disclosed through a supported feature.
- **Authorization:** Visitors browse approved public projections; authenticated members act on their own items; moderators and administrators have audited role-specific permissions. Server authorization and RLS are mandatory even if the UI hides a control.
- **Bidding eligibility:** Email confirmation is required; verified contact, auction-specific terms, and additional risk checks must be enforced according to the final approved policy. Do not infer eligibility from client state.

**Canonical routes:** `/{username}`, `/{username}/edit`, `/{username}/items/{slug}`, `/account/items`, `/account/auctions`, `/auctions`, `/auctions/{id}`, and `/admin/auction-submissions`. Locale-aware route versions and legacy redirects must preserve the same access boundaries.

## 3. Inventory, categories and seller trust (P0)

### 3.1 Member-owned inventory

- Eligible unrestricted items can be created, edited, archived, and displayed on the owner's public store without a seller application. Protected, restricted, counterfeit, stolen, unlawfully excavated, or otherwise prohibited items must not become public merely because they were submitted.
- Store **inventory visibility** and **auction approval/publication** separately. An ordinary item listing does not become a live auction automatically.
- Item fields include title, description, two-level category taxonomy, condition, materials, photos/cover ordering, location, fulfillment method, and provenance/condition evidence when applicable.
- Restricted categories and provenance flags route through documentation and, where required, specialist or moderator review; the [listing policy](listing-policy.md) applies across all entry points.
- Public projections disclose only safe, approved fields; draft photos, ownership evidence and KYC documents remain private.

### 3.2 Send to auction

- The owner explicitly submits an eligible existing item to auction with starting amount, increment, reserve/Buy Now selection where enabled, time window, delivery terms and current acceptance of the binding auction terms.
- A normal member's auction submission requires moderator approval. A member with currently **earned Verified Seller** status may bypass routine human seller-level approval only on eligible screened submissions; prohibited, flagged, high-risk, and legally restricted items still require applicable checks and human/specialist review.
- The global `/auctions` feed shows only approved and public scheduled/live lots. Rejected, pending, paused, cancelled or otherwise unpublished submissions do not appear as live opportunities.
- Every approval path and override is auditable; auction outcome remains linked to the original member-owned item.

### 3.3 Earned reputation (distinct from identity verification)

A seller qualifies only when **all** conditions hold: at least **20 eligible completed, nonreversed sales**, **4.5/5 or higher unrounded average** across eligible genuine 1–5-star reviews, **10 or more distinct verified-purchase reviews**, and **good standing**. Review eligibility requires a completed and settled order from that buyer; one active review per eligible order. Seller self-reviews, unpaid orders and fraudulent or collusive transactions never qualify.

The server recomputes eligibility after sale, review, refund, chargeback, fraud and appeal events, and records policy version, inputs and audit history. Revocation disables **future** fast-track; it must not rewrite historical valid auctions. A Verified Seller badge communicates earned sales performance only: **not KYC, a seller-license claim, or item authenticity certification**. The public UI may show factual counts only from authoritative records. Until real settlement and abuse controls operate, keep manual review and do not manufacture ratings/badges.

## 4. Auction engine (P0)

- Auction states: scheduled, live, ended, settlement_pending, settled, cancelled, and unsold, with explicit allowed transitions, actor checks and audit records.
- An accepted bid requires an authorized eligible user, auction open under **server time**, bidder not owning the lot, proper increment/minimum, and a transaction-safe write to the authoritative store.
- Concurrent bids cannot create contradictory leaders; duplicate requests use request idempotency. Clients use realtime for display only and reconcile from the server on reconnect or ambiguous errors.
- Bid and close operations are race-safe. Closing is idempotent, reserve handling is deterministic, and repeated workers cannot create duplicate winners or purchase orders.
- **Current decided anti-sniping policy (ADR-013):** a valid bid in the final two minutes extends the end to two minutes after that bid, with the closing time capped ten minutes beyond the original deadline. Server time is canonical; the UI must expose a stable countdown and updated end time.
- Public bidding must not disclose a bidder's real identity, private contact details, or hidden reserve amount.
- Buy Now and reserve behavior must match server implementation and **approved consumer-facing terms**. The historic pilot implementation disabled Buy Now after the first bid, but that does **not** settle the product policy (ADR-012). Keep final exposure gated until the product owner decides the rule and corresponding tests/documentation agree.
- Operators can pause/cancel and exceptionally reverse invalid bids only under audited permissions and policy; those exceptions must not silently mutate immutable bid evidence.

## 5. Orders, payments and fulfillment (P0 for real-money pilot)

- A successful auction close or eligible Buy Now creates one authoritative purchase/order, with immutable item price/currency and commission/fee/tax/shipping snapshots.
- Order lifecycle covers awaiting_payment, paid, fulfillment, shipped, delivered, completed, disputed, cancelled and refunded with guarded transitions and a ledger of events/attempts.
- Show the buyer an accurate, explicit breakdown of item amount, buyer fees (if any), taxes, shipping and total **before commitment to payment**; seller-facing commission, payout amounts and fees are separately clear. Exact tax treatment and fee payer remain unresolved business/legal decisions.
- Before real money moves, integrate a **licensed marketplace-capable payment provider** with verified webhook signatures, replay/duplicate prevention, reconciled payouts and refund/chargeback handling. Current simulated checkout is test-only and is not evidence of a provider settlement.
- Define shipping, pickup/handover, proof of delivery, damaged or missing goods, support, return, dispute and refund operations, with authorized staff access and privacy-safe evidence handling.
- Obtain legal/tax review of consumer contracts, withdrawal rights, invoicing, ETBİS/marketplace obligations and protected-item restrictions. A code-complete checkout does not authorize live sales.

## 6. Notifications and communications (P0/P1)

- **P0 transactional:** Outbid, auction-won and payment/order status notifications with idempotent event routing, delivery failure/retry and user-visible status when needed. Essential service communications are distinct from optional marketing consent.
- **P0 privacy and operations:** Message payloads must not leak private names, addresses, payments or hidden bidding information to other users. Honor notification preferences and secure inbox access where implemented.
- **P1 optional:** Web push, interest-based reminders, special-event invites, following alerts and companion animations; marketing frequency limits and opt-out are mandatory where applicable.

## 7. Trust, moderation, privacy and operations (P0)

- Moderator queues support auction submissions, flagged sellers/items, suspicious bids, payments, disputes and restricted-item reviews with actor, timestamp, reason and decision record.
- Maintain RLS, minimum data exposure, secure document storage, request and bid rate limits, anti-self-bidding, verified webhook processing, audit trails, operational observability and incident recovery.
- Publish and honor the applicable KVKK information notices and retention/export/deletion policy, including statutory recordkeeping exceptions. Do not claim deletion when protected financial/legal records must be preserved.
- Operational owners and runbooks are required for closing-job failures, missed notifications, auction fraud, checkout failure, delivery damage and support escalation.

## 8. Pilot acceptance criteria

| ID | Testable requirement |
| --- | --- |
| AC-MEM-01 | Two confirmed members with **no seller applications** can each create inventory and configure exactly one personal store at their unique `/{username}`. |
| AC-MEM-02 | Another user cannot read a member's drafts, identity documents, private bids/orders, or edit their store. |
| AC-LIST-01 | Restricted/prohibited items never appear publicly; eligible ordinary inventory and approved auction publication use separate policies. |
| AC-AUC-01 | Ordinary auction submissions remain private/pending until authorized moderator approval; an eligible Verified Seller fast-track still blocks every flagged/restricted submission. |
| AC-BID-01 | Two simultaneous equal bids yield one authoritative accepted leader; requests are idempotent, and own-item bids fail. |
| AC-BID-02 | Bids after close fail; accepted last-minute bids update the shared server end time under the two-minute/ten-minute cap. |
| AC-CLOSE-01 | Concurrent close workers finalize once, respect reserve, and produce at most one winner and order. |
| AC-TRUST-01 | Seller badge qualification uses 20 sales, >=4.5 **unrounded** stars, >=10 eligible order-backed reviews, good standing; reversals recalculate and may revoke. |
| AC-PAY-01 | Price, fees, tax and shipping are disclosed before paid checkout; duplicate provider events cannot duplicate orders, payouts or refunds. |
| AC-OPS-01 | Moderator/ops activity is authorized, reasoned and auditable; incident and dispute routes have accountable operators. |
| AC-PRIV-01 | Buyer identity/order history stays private and export/retention/deletion operations honor documented legal holds. |
| AC-RELEASE-01 | Hosted migration sequence, production secrets/worker operations, signed legal terms and licensed payment contract are confirmed before **real** customer money moves. |

The detailed [coverage matrix and release gates](12-MVP-ACCEPTANCE-MATRIX.md) map each P0 criterion to Notion tasks and validation owners. A Notion card marked Done is **not** equivalent to production deployment or an independently verified launch sign-off.

## 9. Success metrics

Record, with clear source and denominators: verified/active **member sellers** (distinguish identity from earned reputation), public eligible items, published auctions, valid bidder participation, auction sale rate, completed paid orders, payment completion, revenue net of refunds, repeat buyers, close accuracy, delivery/dispute/fraud rates, genuine review coverage, seller-rating eligibility, badge grant/revocation and trusted-fast-track overrides. Baseline data must distinguish simulated pilot transactions from legally settled revenue. See [pilot KPI plan](09-PILOT-KPIS.md).

## 10. Release scope and dependencies

**P0 product capability:** universal member accounts and store, inventory, moderated auction submission/feed, safe bidding/closing, complete orders, transparent checkout, minimum transactional notifications, controls, moderation, operational support and privacy. Reputation and trusted auto-approval are specified P0 capabilities but may remain **disabled with manual review** for a gated pilot if genuine settlement/review inputs are unavailable and the product owner accepts that scope.

**P0 external launch gates:** Turkish legal/cultural property and consumer-commerce sign-off; licensed marketplace payment and payout contract; final buyer/seller terms and fee/tax rules; seller/item policy; hosted schema drift reconciliation and staged migration validation; qualified operations/incident owners; tested recovery and payments. A demonstration with simulated funds is not a real-money pilot approval.

**Optional P1/post-MVP:** premium 60-minute live events, proxy/max bidding, richer push and social reminders, companion motion, advanced storefront personalization and research-only B2B. Future: livestreams, AI valuation, native mobile, white-label auction-house SaaS. Their absence does not independently block the manual-auction pilot.

## 11. Open decisions requiring owners

| Decision | State | Owner for sign-off |
| --- | --- | --- |
| Buy Now cutoff after first bid | Pilot code precedent, **product policy open** | Product owner + auction engineering |
| Reserve amount/status disclosure | Open; keep exact amount private | Product owner + legal |
| Last-minute extension duration/cap | **Decided** ADR-013: 2 minutes with +10-minute cap; verify code and terms | Product owner + engineering |
| Winner nonpayment fallback and penalties | Open; no automatic second bidder award assumed | Product owner + legal + operations |
| Fee payer, commissions, taxes and invoice treatment | Open; no proposed rate is binding | Product owner + finance + legal |
| Risk/identity verification for seller and bidder | Universal access decided; exact thresholds/checkpoints open | Trust/compliance + product owner |
| Payment provider and settlement schedule | Open/launch blocking | Finance + legal + engineering |
| Premium event launch timing | P1 principle; not P0 | Product owner |
| Eligible sale definition and review/appeal windows | Open refinements to decided badge thresholds | Trust + operations + product owner |
| Ordinary non-auction checkout scope | Open | Product owner + engineering |

**Approval record:** Product owner approval of this PRD and its open-decision list: **pending**. Legal, finance, payment-provider and production rollout approvals: **pending independent evidence**. Review the [decision log](08-DECISION-LOG.md) before marking this document decided.
