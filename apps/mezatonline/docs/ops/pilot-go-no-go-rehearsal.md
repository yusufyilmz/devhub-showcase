# Mezatonline — Invited pilot rehearsal and launch decision record (MT-063)

**Status:** Reusable rehearsal script and sign-off template; **no hosted rehearsal or real-money launch approval has occurred**. See [Notion MT-063](https://app.notion.com/p/42131f7bdb5681d4b7dbc8f444ffe9f4), [PRD](../project/01-PRD.md), [P0 acceptance matrix](../project/12-MVP-ACCEPTANCE-MATRIX.md), and [pilot KPIs](../project/09-PILOT-KPIS.md).

## Hard separation of environments

- **Local/disposable:** Synthetic accounts and simulated checkout only. Safe for engineering iteration; cannot sign off hosted readiness.
- **Approved hosted staging:** Private invited testers and sandbox provider flows only after hosted migrations, access controls and sensitive-data policies pass. All payment/payout scenarios must be clearly marked simulated unless a licensed provider's sandbox proves interactions.
- **Real-money production:** Requires independently recorded legal, consumer, provider, KYC/AML where applicable, data protection, accounting and operational approvals. A simulated pilot never substitutes for these gates.

## Rehearsal script and evidence IDs

| ID | Journey / failure injection | Pass criterion | Owner | Evidence |
| --- | --- | --- | --- | --- |
| R-01 | Sign in two invited members, create unique personal stores, ordinary inventory | No seller application for eligible ordinary inventory; each can edit only their data | Identity engineer | Pending |
| R-02 | Upload restricted/provenance item; request moderator review | Missing or unlawful evidence blocks publication and verified-seller fast track | Trust + legal | Pending |
| R-03 | Approve eligible auction; view catalog and lot | Accurate item/fees/terms, no unverified trust badges | Product + frontend | Pending |
| R-04 | Concurrent bids, self-bid, rate-limited attempt and late offer | Exactly authoritative accepted offers; own-item denied; extension policy honored | Auction engineer | Pending |
| R-05 | Close auction and induce scheduler restart/retry | One committed outcome/order; no double winner; recovery observable | DB/operations | Pending |
| R-06 | Simulate winner notification delivery failure/retry | Correct EN/TR recipient, channel consent, dedupe and traceable retry | Notifications | Pending |
| R-07 | Sandbox payment/webhook replay, failed collection, refund, chargeback | Ledger and order consistent; no double capture/refund; seller payout gate respected | Finance/payment | Pending |
| R-08 | Shipment delay, damage/dispute, reviewed decision | Participant privacy, immutable case outcome and valid financial follow-up | Support/trust | Pending |
| R-09 | Request user data export/deletion and submit privacy complaint | Authorized identity, lawful retention/hold exception and audit trace | Privacy/legal | Pending |
| R-10 | Induce app error and host migration rollback/forward recovery | Alert actually arrives with environment/release; restore/recovery evidence exists | On-call/DB | Pending |
| R-11 | Device/theme/accessibility and invite-only negative paths | EN/TR, mobile/desktop, keyboard, reduced motion, RLS and guest-denial pass | QA/security | Pending |

For each case save: environment and SHA, synthetic fixture IDs, actual vs expected behavior, sanitized screenshots/logs, owner, reviewer, UTC time, defect link, retry evidence and final pass/fail. Never store credentials, customer data, raw KYC documents or provider secrets in PR comments.

## Cohort and KPI preparation

- Confirm interviews with **at least five** actual potential sellers and a realistic, consenting **5–10 seller** invitation pipeline; record date and anonymized research notes, not fabricated outreach outcomes.
- Prepare **50–100 candidate items if available**, explicitly distinguishing drafted, legal-review-approved and auction-published counts; item quantity is a goal, not evidence of actual inventory.
- Define event numerator and denominator before measuring: approved/attempted auction publications, eligible bids/attempts, successful closes/eligible closes, notification deliveries/eligible events, orders/committed winners, disputes/fulfilled orders. Separate simulated and real-money datasets.
- Name actual support response coverage, approved operator roles and escalation contacts before invitations.

## Final decision form

| Gate | Evidence/link | Reviewer/authority | Result (pass/fail/not tested) |
| --- | --- | --- | --- |
| Staging schema, backups, RLS and Auth | Pending | DB + security | Not tested |
| Auction concurrency, close and recovery | Pending | Engineering | Not tested |
| Orders, payment/reconciliation and shipping | Pending | Payment + operations | Not tested |
| Legal item restrictions and consumer terms | Pending | Turkish counsel/product | Not approved |
| KVKK requests and retention | Pending | Privacy officer | Not approved |
| Provider contract / financial flows | Pending | Finance/provider | Not approved |
| Incident response/telemetry and support rota | Pending | On-call/support | Not tested |
| Pilot recruitment and informed consent | Pending | Product | Not demonstrated |

**Decision: NO-GO until every mandatory gate is evidenced and signed.** Decision owner, review time, launch scope, conditions and next review date must be filled from actual meeting records. Never treat this template as a signed decision.
