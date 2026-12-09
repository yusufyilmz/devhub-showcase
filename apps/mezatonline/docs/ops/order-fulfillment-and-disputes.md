# Mezatonline — Order fulfillment and dispute operating contract (MT-028)

**Status:** Implementation-ready workflow proposal, not evidence that server actions, RLS, or an operations queue exist. Live shipping promises, cancellation rights, deadlines and return/refund rules require product and Turkish consumer-law approval. Read with [PRD v1.0 proposal](../project/01-PRD.md), [trust launch review](../project/13-KVKK-LEGAL-LAUNCH-REVIEW.md), and [Notion MT-028](https://app.notion.com/p/41f31f7bdb568123a8b6d033f28b2f18).

## Independent state machines

Fulfillment and dispute state **must not** overload payment, settlement, or auction status. Operators should preserve independently auditable state and versioned transitions.

| Domain | Proposed states | Authorized transition / preconditions |
| --- | --- | --- |
| Fulfillment | `awaiting_seller`, `preparing`, `shipped`, `delivered`, `issue_reported`, `cancelled` | Seller can record preparation and shipment for own eligible order; buyer may confirm receipt; carrier webhook, where contracted, is verified server-side; operator may correct with reason and audit |
| Dispute | `open`, `awaiting_buyer_evidence`, `awaiting_seller_evidence`, `under_review`, `resolved_buyer`, `resolved_seller`, `closed` | Buyer or seller who is an order participant can open; only assigned support/trust operator decides; decisions must reference evidence and policy version |
| Payment/financial | Separate payment, refund, chargeback and payout ledger states | Only approved payment reconciliation service or authorized finance operator changes money states; dispute closure never itself fabricates refund/payout success |

State names above are a **proposed API vocabulary**; reconcile with actual repository enums, migrations and established contracts before coding. Use server-owned timestamps and optimistic concurrency control so competing actions cannot silently overwrite a newer state.

## Participant and authorization matrix

| Action | Buyer | Seller | Authorized operator | Anonymous/unrelated member |
| --- | --- | --- | --- | --- |
| Read non-sensitive order/fulfillment status | Own orders | Own orders | Assigned scope only | Deny |
| Mark prepared / shipped with evidence | Deny | Own eligible order only | Restricted override with reason | Deny |
| Confirm receipt / report failed delivery | Own order | May report failure | Scoped intervention | Deny |
| Open dispute and attach evidence | Own order | Own order | On behalf with auditable origin | Deny |
| Resolve dispute / initiate approved financial remedy | Deny | Deny | Explicit scoped role and two-person approval where mandated | Deny |
| Read private dispute attachments | Own allowed submissions or disclosed counterpart evidence | Same | Assigned case | Deny |

Never use a public storefront as authorization for private order data. Attachments live in private storage with short-lived signed access and a separate access audit. Public links must not contain document paths, addresses, or third-party account identifiers.

## Suggested immutable event record

`order_id`, `event_id`, `event_type`, `state_from`, `state_to`, `actor_type`, `actor_id` (internal only), `occurred_at` (server time), `policy_version`, `reason_code`, `evidence_refs` (private), `request_id`, and an `idempotency_key` for external callbacks. Avoid logging private delivery addresses, messages or attachments in shared operational logs. Record actor access to evidence separately.

## Workflow examples and expected outcome

1. **Normal delivery:** Authorized seller records shipment; buyer sees status; buyer confirmation or trusted carrier proof marks delivery; eligible settlement/reputation is evaluated by authoritative financial/order policy, not by UI status alone.
2. **Delayed delivery:** Buyer reports nonarrival; case enters `open`, records the permitted promised delivery date, shipment tracking and seller response; support pauses payout when policy allows and resolves with documented decision.
3. **Dispute and refund:** Buyer opens issue, uploads evidence, seller is notified without leaking private details; assigned operator evaluates facts and records decision; a **separate** financial process initiates any refund and confirms provider outcome before marking refunded.
4. **Competing writes:** Buyer confirms delivery while operator flags a dispute; state transition with stale version must return conflict, require reload and preserve both audit events.
5. **Unauthorized access:** Different member attempts to query, mutate or retrieve evidence; RLS/RPC denies with no confirmation of case existence.

## Decisions to approve before live orders

- Shipping arrangements, carrier/insurance responsibilities, service deadlines, identity-verified handoff and consequences of damaged goods.
- Consumer cancellation/withdrawal rules, seller professional vs individual classification, refund source and commission/tax treatment.
- Dispute escalation SLA, who can place financial holds, approval levels, complaints and regulator handling.
- Explicit finance-provider settlement/chargeback compatibility and access retention periods.

## Implementation/test checklist

- [ ] Write the authenticated service/repository transitions and DB constraints; enforce participant access in RLS/RPC and operator allowlists.
- [ ] Implement idempotent event append and transactional state updates, retries and duplicate carrier/payment callbacks.
- [ ] Surface buyer/seller permitted states in EN/TR and an operator-only evidence-backed case queue (related MT-059).
- [ ] Test success, delayed delivery, competing transitions, manipulated IDs, wrong roles, missing documents, payout holds and double refund attempts with local PostgreSQL and staging.
- [ ] Obtain named business/legal owners and record signed versions of deadlines and consumer-facing notices.
