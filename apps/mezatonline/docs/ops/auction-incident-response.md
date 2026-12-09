# Mezatonline — Auction incident and alert-response runbook (MT-036)

**Status:** Recovery procedure for the allowlisted events in [observability](../observability.md). Delivery is off until `MEZATONLINE_ALERT_URL` is set. Thresholds below stay review thresholds until a staging drill records a real page. See [trust checklist](../project/07-TRUST-COMPLIANCE.md), [MVP acceptance matrix](../project/12-MVP-ACCEPTANCE-MATRIX.md), and [Notion MT-036](https://app.notion.com/p/41f31f7bdb5681f287e6d86a22a11cab).

## 1. Severity and ownership

| Severity | Trigger examples | Initial owner / action |
| --- | --- | --- |
| SEV-1 | Duplicate winners or settled orders, compromised service-role credentials, cross-account data exposure, unauthorized real-money collection | On-call engineering immediately; suspend affected activity through approved operator controls; alert security, legal/finance as relevant |
| SEV-2 | Close scheduler halted or late; worker repeated failures; bid path abnormally rejecting eligible members; provider callback backlog | On-call engineering + auction/DB owner; contain, inspect migration/queue state, recover idempotently |
| SEV-3 | Delayed noncritical transactional notification, transient UI error, visual defect without auction correctness issue | Feature owner; ticket, prioritize and monitor |

**Before enabling alerts:** assign a named rota for each environment, escalation contact, backup owner and channel destination. Avoid public channels for private account/payment incidents.

## 2. Safe correlation contract

Log an opaque `requestId`, stable `event`, `operation`, `outcome`, sanitized `errorCode`, `durationMs`, `environment`, and `release` (commit/version), where available. Generate IDs at a trusted request boundary, propagate them across eligible RPC/job records, and include them in safe support receipts. Never mistake client-generated IDs for authorization.

**Proposed event taxonomy** (requires instrumentation and tests):

| Workflow | Normal / failure event names | Cross-system correlation |
| --- | --- | --- |
| Authentication | `auth.callback.completed`, `auth.callback.failed` | request ID, environment and release; no email/token |
| Offer placement | `auction.offer.accepted`, `auction.offer.rejected`, `auction.offer.failed` | request UUID and auction UUID in **restricted** database audit; public telemetry only low-cardinality operation/error |
| Auction close | `auction.close.started`, `auction.close.completed`, `auction.close.retry`, `auction.close.failed` | run/auction IDs in restricted audit, scheduler release and worker attempt |
| Order creation / settlement | `order.create.completed`, `order.create.failed`, `payment.reconcile.failed` | order reference inside privileged logs, not public metrics labels |
| Email/outbox | `notification.delivery.completed`, `notification.delivery.failed`, `notification.outbox.backlog` | event key stored privately, provider message ID protected |

Do not log cookies, authorization headers, secret keys, refresh tokens, invoice or payment-card fields, raw SQL/API errors, payloads, recipient addresses, private bidder identifiers, unrestricted URLs/query strings or full user-submitted descriptions. A deliberate allowlist is required at every boundary; browser console logs are not a safe production sink.

## 3. Proposed alerts — thresholds must be tuned against staging baselines

| Signal | Initial condition for operator review (proposal) | Ownership / next check |
| --- | --- | --- |
| Auction close delay | Due closing job > 60 seconds late for any auction, or scheduled worker hasn't succeeded in 2 expected cycles | Auction/DB on-call; inspect scheduler, locks and stuck `closing` lots |
| Duplicate settlement invariant | Any lot linked to > 1 winning order or conflicting settlement events | SEV-1; stop affected processing; do **not** replay blindly |
| Offer failure spike | Unexpected error rate > 5% over 5 minutes with >=20 attempts | Auction engineering; separate legitimate domain denials from database errors |
| Order creation / callback | Unreconciled completed auction > 5 minutes or webhook retries continuously failing | Payments and auction engineering; preserve idempotency and ledger trail |
| Outbox backlog | Oldest due transactional event > 10 minutes or > 3 exhausted retries | Notifications on-call; verify recipient, suppression and delivery keys |
| Sign-in anomaly | Significant increase above observed auth error baseline for 5 minutes | Auth owner; verify provider settings without disclosing identities |
| Error quota | Provider usage reaches 80% of free quota | Observability owner; reduce capture, not security-relevant event integrity |

These are **candidate thresholds, not active monitors**. Review against expected pilot traffic, especially low-volume periods, before enabling paging.

## 4. First response checklist

1. Capture UTC start time, environment, release/commit and report ID; declare severity. Avoid screenshots of sensitive accounts in public tickets.
2. Determine affected state: open auction, `closing`, closed order, invoice/payment or inbox. Inspect **read-only** counters first, using authorized service consoles.
3. Look up `requestId` and correlation only in the appropriate restricted event/audit store. Confirm that the case contains no cross-account data.
4. Decide whether to pause a single affected auction via approved, audited operator action (MT-057), or temporarily disable a broader feature with an explicit incident commander. Never update tables directly as a routine workaround.
5. Check provider status, deployment diff, migration history and infrastructure errors; maintain clear before/after observations.
6. Recover with idempotent scheduled job replay or reviewed application rollback as appropriate. Inspect existing order/payment state **before** replaying any job that creates a winner/order. Restore only after reconciling references.
7. Verify auctions, orders and notices have coherent server-authoritative states after recovery. Announce outcome to support without exposing private identities.
8. Record root cause, blast radius, corrective action, tests, approval and follow-up in a private incident report.

### Close worker guidance

The repository's [observability guide](../observability.md) documents an existing `closing` state and a scheduler cadence of 10 seconds with a batch up to 30 due auctions **in its recorded implementation context**; confirm active runtime configuration before using those values as evidence. A lot can be `closing` while awaiting durable settlement. **Never** create a second order manually as a response to a delayed worker. Existing rate limiting and private `auction_private.offer_audit_events` aid offer triage, but this is not a substitute for end-to-end telemetry.

## 5. Staging drills and acceptance evidence

- [ ] Confirm hosted staging URL, Supabase project, release and deployment SHA are known.
- [ ] Inject a **synthetic** unexpected sign-in/offer error with a test account; inspect receiving service for event, environment, release and safe request ID.
- [ ] Compare emitted event fields against redaction allowlist and inspect breadcrumbs; fail the test if token/PII leaks.
- [ ] Pause a synthetic close-worker schedule where authorized; confirm operator alert, old due lot detection and single idempotent closure after recovery.
- [ ] Make one synthetic order flow fail, retry, and verify at most one winning order plus an investigable record.
- [ ] Reproduce a notification delivery failure and safe retry, verifying the recipient/event/channel dedupe key.
- [ ] Demonstrate alert ownership, escalation destination, silence policy, recovery and rollback instructions with the operator.
- [ ] Attach run IDs, UTC timestamps, sanitized proof, issue IDs and named owner sign-off in the MT-036 Notion task.

**Completion rule for MT-036:** configured and tested live alert channel + actual instrumented events + synthetic end-to-end failure reaching an operator + documented safe recovery. Publishing this guide does **not** mark that complete.
