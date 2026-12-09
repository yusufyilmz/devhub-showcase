# Mezatonline — P0 MVP acceptance, task coverage and release gates

**Snapshot date:** November 24, 2026 · **Proposed baseline for MT-067**  
**Inputs:** [PRD v1.0 draft](01-PRD.md), [roadmap](03-ROADMAP.md), [canonical member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md), [seller trust policy](11-SELLER-REPUTATION-AND-VERIFICATION.md), [trust checklist](07-TRUST-COMPLIANCE.md), [pilot KPIs](09-PILOT-KPIS.md), and live [Notion board](https://app.notion.com/p/41f31f7bdb56805883b1f3c045dd5e1c?v=41f31f7bdb5680f19f05000c2836d88e).

> **Evidence convention:** Status below is the **Notion board state at snapshot time**, not a claim that a pull request is merged, migration is deployed, code is verified, or a contract is executed. Engineering acceptance requires reproducible tests on the relevant commit; live-money acceptance additionally requires externally signed evidence.

## P0 requirement-to-task matrix

| P0 criterion / capability | Coverage in Notion | Snapshot | Verification and remaining gate / owner |
| --- | --- | --- | --- |
| AC-MEM-01: One account, one public username/store, no mandatory seller application | MT-041–044 | Done | Verify DB constraints, migration/backfill and two-member browser journey in staging; engineering |
| AC-MEM-02: Owner edits/profile privacy/RLS | MT-006–009; MT-041–044; MT-065 | Older Done; MT-041–044 Done; MT-065 Ready | Cross-member/anonymous negative tests, KYC and order privacy; security |
| Public eligible item inventory and safe two-level taxonomy | MT-010–013; MT-044; MT-064 | Earlier Done; MT-044 Done; MT-064 Ready | Restricted-item evidence checks and policy approvals; catalog + trust |
| AC-LIST-01: Independent auction approval vs ordinary inventory | MT-045–046; MT-049; MT-064 | MT-045–049 Done; MT-064 Ready | Feed projection rejects pending/restricted items; engineering + moderation |
| Likes, follows, public profile/store and account navigation | MT-014–015; MT-042–048 | Done | Accessibility, ownership, privacy and regression validation; frontend |
| AC-AUC-01: Admin approval and safe earned fast-track | MT-049–053; MT-064 | MT-049 Done; MT-050–053 In review; MT-064 Ready | Flagged/restricted submissions always reviewed; genuine settled data required; trust + engineering |
| AC-TRUST-01: Reviews/reputation 20 / 4.5 / 10 / good standing | MT-050–053; MT-058 | MT-050–053 In review; MT-058 Ready | No synthetic badge; refunds/fraud recalculate; trust + payments |
| Authenticated, contact-verified, terms-accepting bidder | MT-006–009; MT-056; MT-062 | Earlier Done; MT-056 and MT-062 Ready | End-to-end eligibility and versioned consent evidence; auth + product + legal |
| AC-BID-01: Authorized transactional bids; own-item ban; concurrency | MT-016–017; MT-022–023 | MT-016–017 and MT-023 Done; MT-022 In review | Postgres race and policy tests, logs/rate-limit checks; auction engineering |
| AC-BID-02: Accurate countdown, last-minute extensions | MT-018; MT-020–021; MT-061 | MT-018, 020–021 Done; MT-061 Ready | Server-time +10-minute cap, reserve and Buy Now policy disclosure; auction engineering + product |
| AC-CLOSE-01: Idempotent closing and single winner/order | MT-019; MT-023; MT-025; MT-061 | MT-019, 023 Done; MT-025 In review; MT-061 Ready | DB worker concurrency, retries, cron and outbox exercise; auction engineering + SRE |
| Pauses, exceptional reversals and audit trail | MT-022; MT-034; MT-057 | MT-022 In review; MT-034 and MT-057 Ready | RBAC, immutable evidence, reasoned audit events; trust + engineering |
| AC-PAY-01: Order state, checkout totals, payment webhook and payout | MT-025–028; MT-058 | MT-025 In review; MT-026 Not started; MT-027–028 and MT-058 Ready | **Real-money blocker:** signed licensed provider integration, tax sign-off, staging payout/refund reconciliation; finance + legal |
| Shipping, returns, dispute and restricted ops queue | MT-028; MT-034; MT-059 | Ready | Staff permissions, evidence, refund/damage drills; operations |
| Transactional notifications and separated consent | MT-029; MT-060–061; MT-069 | Ready | Delivery retries, inbox isolation, transaction vs marketing choices; notifications + privacy |
| AC-OPS-01: Moderation, fraud detection, observability and recovery | MT-033–036; MT-057; MT-059; MT-061 | MT-033 Done; other tasks Ready | Incident rehearsal, alert thresholds, on-call owner, complaint logs; operations + security |
| AC-PRIV-01: Legal notices, data minimization, export/retention/deletion | MT-007; MT-035; MT-065 | MT-007 Done; MT-035 and MT-065 Ready | KVKK sign-off, protected records holds, access tests; legal + privacy + security |
| AC-RELEASE-01: Hosted migration safety, pilot rehearsal and approval | MT-055; MT-063; MT-067; MT-037–038 | MT-055, 063 Ready; MT-067 In progress; MT-037–038 Not started | Hosted drift remediation, full pilot rehearsal and documented sign-off; engineering + product + legal |

**Coverage finding:** Every listed core P0 capability has at least one Notion task. This is **task coverage**, not completion. A separate approval or new Notion task is required if product/legal review identifies an uncovered duty or a failed acceptance check; do not silently merge external legal obligations into an engineering Done card.

## Pilot critical path and go/no-go

| Stage | Owner | Mandatory evidence | Gate |
| --- | --- | --- | --- |
| 1. Product scope | Product owner | Approval of PRD, first-bid Buy Now, reserve disclosure, terms, fees, failed-payment sequence | Open |
| 2. Legal and category scope | Turkish legal counsel + trust | ETBİS/consumer contracts/withdrawal and Law No. 2863 restrictions, restricted-category handling, seller type and tax advice | Open: **blocks real money** |
| 3. Hosted schema | Engineering/DB owner | Ordered migration drift reconciliation (MT-055), backfill proof, RLS negative tests and staging rehearsal | Open: **blocks deployment** |
| 4. Auction integrity | Auction engineering + security | Concurrent bids, extension cap, worker idempotency, rate-limit and operator override tests | Open: verify at release commit |
| 5. Financial rails | Finance + licensed provider + engineering | Signed provider contract, webhook authentication/replay tests, payout/refund/chargeback ledger, exact taxes/fees | Open: **blocks real money** |
| 6. Safety and operations | Trust + support + SRE + privacy | Incident runbook, private-data workflows, alerts, staff queue, completed support/recovery drill | Open |
| 7. Full pilot rehearsal | Product + operations | 5–10 seller target, 50–100 approved items target, invited buyers, audit logs and clear real vs simulated KPI denominators | Not started / MT-063 Ready |
| 8. Final go/no-go | Product, legal, finance, trust/ops, engineering | Recorded owners, date, scope and signed evidence against stages 1–7 | Pending |

**Release rule:** A private **simulation** can validate UX/bidding without making live-payment claims. For a **real-money pilot**, every real-money blocker above must be satisfied, regardless of whether software PRs are merged. Do not move a stage to Passed based only on an unverified Notion status.

## Open decision register (product review required)

| Subject | Current interpretation | Owner / next action |
| --- | --- | --- |
| Buy Now after first bid | Historic pilot disables; final policy **open** | Product owner to adopt or revise and align legal terms + automated tests |
| Reserve disclosure | Exact value remains private; whether to show met/unmet **open** | Product owner + legal |
| Anti-sniping | **Decided**: 2-minute reset, max 10 minutes beyond original end | Engineering to verify actual implementation and terms |
| Winner nonpayment | Secondary bidder selection and penalties **open** | Product + legal + support |
| Fee payer and tax | No binding seller/buyer commission, VAT or invoicing rule | Finance + tax/legal |
| Identity, KYC, seller verification | Universal selling decided; conditional KYC/payout triggers **open** | Trust + legal + provider |
| Payment provider | Licensed marketplace provider **not selected/contracted in evidence** | Finance + legal |
| Premium 60-minute event | P1; **not required for P0 launch** | Product owner |
| Eligible sale / review policy refinements | Thresholds decided, review/appeal windows still open | Trust + support |

## Optional P1/post-MVP, excluded from launch blocking

- MT-024 proxy/max bidding, MT-030–032 special event and web push, MT-039 premium event measurement, MT-040 B2B, MT-066 premium event discovery, MT-070–077 enhancement notifications/companion, and visual refinements MT-079–102 when not needed for a11y/safety. Optional does **not** remove baseline accessibility or privacy requirements.
- Future livestreaming, AI appraisal and native mobile need separate product decisions.

## Review sign-offs

| Reviewer | Role | Decision | Date / evidence |
| --- | --- | --- | --- |
| TBD | Product owner | **Pending** | Approval of v1.0 and decision list |
| TBD | Legal/compliance | **Pending** | Consumer, ETBİS/KVKK/cultural-item review |
| TBD | Finance/payment provider | **Pending** | Contract, fees, tax, payouts |
| TBD | Engineering/DB/operations | **Pending** | Staging migrations, integration tests, incident rehearsal |

**Revision note:** This document does not retroactively change completed card evidence, historic migrations, or the meaning of the current seller-gated pilot. Reconcile actual deployed code and board status during release review.
