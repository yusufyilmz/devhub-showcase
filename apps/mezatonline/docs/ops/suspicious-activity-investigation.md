# Mezatonline — Suspicious auction activity investigation playbook (MT-034)

**Status:** Proposed restricted operations workflow; **not** an implemented operator console or fraud engine. Read [observability](../observability.md), [incident response](auction-incident-response.md), [trust policy](../project/07-TRUST-COMPLIANCE.md), and [Notion MT-034](https://app.notion.com/p/41f31f7bdb5681e2ae8fc91156e43586).

## Investigable signals and limitations

| Signal | Minimal evidence to review | False-positive handling |
| --- | --- | --- |
| Self-bid or linked-account suspicion | Auction/item ownership, rejected `seller_cannot_bid` events, approved account-link indicators | A rejected self-bid does not by itself prove a second account or malicious intent |
| Rapid alternating bids / bid manipulation | Server-accepted offer sequence and request keys, timestamps, eligible actors under restricted access | Popular timed auctions can produce rapid legitimate bids; require contextual review |
| Abnormal high-value or last-moment activity | Approved offer state, published time and anti-sniping extensions, risk flags | Real bidding surges and auto-extensions are expected |
| Winner payment anomaly / repeated refunds | Order and provider-verified settlement events, private disputes | Avoid assuming fraud from a single failed card or chargeback |
| Duplicate close / event delivery | Closing records, outbox IDs, retry attempts, committed winner/order state | Replayed notifications are not necessarily duplicate orders |

There is no entitlement to arbitrary account browsing. Only designated trust/security operators with a case assignment and a documented purpose may join private records across members. Existing `auction_private.offer_audit_events` supports offer-attempt evidence but is not a full financial ledger or cross-account detector.

## Case schema (design proposal)

A case has `case_id`, `severity`, `source_signal`, `auction_id`, scoped `order_id` where applicable, `status`, `assigned_role`, `opened_at`, `risk_reason_code`, `decision`, `decision_reason`, `decision_at`, `reviewer_id`, `evidence_manifest_hash`, `retention_policy_version` and immutable audit events. Personal identifiers and source documents are stored in private, role-gated references rather than public case comments.

Possible states: `new` → `triaged` → `investigating` → `awaiting_evidence` → `decision_pending` → `closed` or `escalated`; every closure includes rationale and available appeal route. An operator must not change an auction offer by direct table edit: use separately audited MT-057 pause/cancel/reversal actions and approved payment workflows.

## Reconstructing one auction timeline

1. Authenticate as an assigned operator in the correct environment. Use the auction UUID; confirm environment, schema/migration version and time-zone convention (timestamps in UTC).
2. Record published start, original end, extensions, reserve visibility rules, approval state, and current **committed** auction state.
3. Review allowed offer-attempt audit rows and accepted bid records, preserving `request_id` and server ordering. An audit row reports the attempted rule outcome, **not** proof of an accepted bid unless cross-checked with transaction state.
4. Correlate scheduler/settlement events, winner/order generation, outbox messages and provider-verified financial state, highlighting absent telemetry explicitly.
5. Attach an evidence manifest with internal IDs, timestamps, evidence type, provenance and access restrictions. Do not paste addresses, auth data, KYC scans or provider payloads into ordinary tickets.
6. Record finding as `no_issue`, `insufficient_evidence`, `policy_violation`, or `escalated` with a reviewer and next action. Alert the appropriate compliance/legal authority for suspected theft, sanctions or restricted cultural property.

## Synthetic rehearsal cases

- Seller attempts own-lot offer; show rejected audit outcome and **no** accepted bid; verify ordinary buyer cannot read audit row.
- Two distinct legitimate bidders race; reconstruct exactly one accepted leading state for each serializable transition and no double winner.
- Replayed closing event/outbox delivery; distinguish repeated delivery attempt from committed duplicate close or financial settlement.
- Suspicious-looking rapid bids that are legal; record `no_issue`, demonstrate human override/escalation review and avoid unjustified automatic sanctions.
- Reviewer attempts an unauthorized action; enforce DB/service deny and record operator-access audit.

## Outstanding implementation gates

- [ ] Build restricted case queue and approved cross-table evidence queries with least-privilege role and RLS tests.
- [ ] Introduce documented risk signals and a false-positive review/escalation path; avoid black-box auto-bans.
- [ ] Implement immutable case/audit history, evidence retention and redacted exports.
- [ ] Perform synthetic role-negative tests and staging operator rehearsal; sign off the policy and ownership model.
