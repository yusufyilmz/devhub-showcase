# Observability

## When to read

Read this before adding logs, changing log levels, or planning hosted error monitoring. It describes the **current** lightweight baseline in Mezatonline and how to extend it without leaking auction or auth data.

## Decision and implementation status

| Capability              | Current status                                                     |
| ----------------------- | ------------------------------------------------------------------ |
| Server structured logs  | Allowlisted events in `@shared/mezatonline-lib/services/telemetry` |
| Client HTTP logging     | Shared client logger from `@shared/utils/client-logger`            |
| CLI output              | `tools/cli` `logInfo` / `logError` helpers for developer commands  |
| Error tracking (Sentry) | **Not installed**; checklist below is guidance only                |
| Metrics and dashboards  | Not configured                                                     |

Adopt Sentry only when there is a hosted environment to receive events. The safe-event helper posts JSON only when `MEZATONLINE_ALERT_URL` is an `https` URL. A missing URL discards the event and does not change the user operation. `MEZATONLINE_ENVIRONMENT` and `MEZATONLINE_RELEASE` override `NODE_ENV` and `GITHUB_SHA`. This guide does not install SDKs or create accounts.

## Free service comparison

Recheck vendor quotas before enabling ingestion.

| Option | Free basis | Fit for Mezatonline |
| --- | --- | --- |
| Shared client logger | No subscription | Existing shared browser logging |
| Pino (future) | Open source | Structured server logs on Node actions and routes |
| Sentry Developer | Sentry free tier with quotas | Recommended if you add hosted error triage later |

Sources: [Sentry pricing](https://sentry.io/pricing/), [Pino](https://getpino.io/).

Choose explicit free plans. Do not enable paid overages automatically.

## Event contract

When you add server logging, use structured, allowlisted fields. This is the convention for **new** instrumentation.

| Field                    | Meaning                                             |
| ------------------------ | --------------------------------------------------- |
| `event`                  | Stable name, such as `auction.offer.rejected`       |
| `requestId`              | Opaque correlation ID; never a session token        |
| `operation`              | Low-cardinality operation name                      |
| `outcome`                | `success`, `rejected`, or `failure`                 |
| `durationMs`             | Elapsed time with a monotonic clock                 |
| `errorCode`              | Sanitized internal code, not a raw provider message |
| `release`, `environment` | Deployment commit and environment when supplied     |

Use route templates (`/{locale}`) instead of full URLs with query strings. Do not use user IDs, e-mail addresses, or bid amounts as metric labels unless product policy explicitly allows it.

Example shape for a future Pino call:

```ts
logger.error(
  {
    errorCode: "RPC_REJECTED",
    event: "auction.offer.failed",
    operation: "place_auction_offer",
    outcome: "rejected",
  },
  "Offer rejected",
);
```

Use **info** for meaningful successes, **warn** for degraded behavior, **error** for unexpected failures. Expected validation and pilot-membership denials should not spam error trackers.

## Privacy

Never log or ship to third parties:

- Authentication headers, cookies, refresh tokens, or service-role keys
- Complete request or response bodies
- Raw Supabase error payloads that may contain PII
- Pilot user e-mail addresses in production telemetry

Allowlist context at the call site. Default framework logging is not comprehensive redaction.

Keep session replay, request-body capture, and profiling **disabled** until reviewed. Treat exported logs and screenshots as potentially sensitive (browser tests especially).

## Client logging

The shared runtime HTTP hooks use `@shared/utils/client-logger` around requests. Keep marketplace credentials, bid payloads and private URL parameters out of browser logging. Use the allowlisted server event helper for production operational events.

## Sentry rollout checklist (pending)

Use only when deploying a hosted pilot beyond local development:

1. Create a project on an explicit free plan and note quota limits.
2. Follow the [Next.js Sentry guide](https://docs.sentry.io/platforms/javascript/guides/nextjs/) for a compatible SDK. Pin versions in the workspace catalog.
3. Supply DSN and environment through deployment secrets. A missing DSN must not break local runs, CI, or builds.
4. Disable default PII, replay, and profiling. Scrub breadcrumbs and exception text.
5. Capture unexpected failures once at a suitable boundary. Preserve expected RPC rejections without exception noise.
6. Trigger a synthetic error in staging, inspect received events for sensitive fields, then tune sampling.

Completion means an event was actually observed in the tracker, not merely that a DSN exists.

## Safe events

`publishOperationalEvent` keeps only `event`, `operation`, `outcome`, `errorCode`, `durationMs`, `requestId`, `environment`, and `release`. Request IDs must be UUIDs. Sign-in, the auth callback, offer placement, order payment, and delivery failure call it. Auction close remains the database scheduler in [Auction closing recovery](#auction-closing-recovery); `auction.close.completed` and `auction.close.failed` are reserved for that worker’s report and are not a second settlement path.

`reportSyntheticFailure` posts `telemetry.synthetic.failed` with `errorCode: synthetic_failure`. A unit test checks that the posted JSON includes environment, release, and request ID, and that credentials, raw payloads, and buyer data are absent.

Alert ownership, severity, and starting thresholds are in [auction incident response](ops/auction-incident-response.md). They are review thresholds, not paging rules, until `MEZATONLINE_ALERT_URL` is set for that environment and a staging drill is recorded.

## Signals and initial alert ideas

Tune after collecting a baseline. Delivery is inactive until the alert URL is configured.

| Signal | Starting idea | Response |
| --- | --- | --- |
| Unexpected app errors | New error grouped by release | Compare to latest deploy |
| Offer RPC failures | Spike in `auction.offer.failed` with `failure` | Check Supabase status and migrations |
| Auth callback errors | Repeated sign-in failures | Check Auth redirect URLs and pilot metadata |
| Telemetry quota | 80% of free monthly allowance | Reduce noise and sampling |

## Incident workflow

1. Identify operation, environment, release, and time window.
2. Correlate sanitized logs by `requestId` if available.
3. Reproduce with synthetic pilot users locally or in staging.
4. Fix or roll back through the normal reviewed deploy process ([deployments.md](deployments.md)).
5. Document cause, impact, and follow-up without pasting private logs into public issues.

A lack of events can mean broken telemetry or quota exhaustion; it does not prove the application is healthy.

## Offer audit and pilot rate limit

`place_auction_offer` allows 30 attempts per confirmed pilot account in a 60-second window starting from its first attempt. Bids, Buy Now, business-rule denials and retries share the budget across lots and app instances. When the budget runs out, the RPC returns `errorCode: rate_limited`. The app tells the member to wait up to a minute and preserves the request key for retry. Form input rejected by the server action before the RPC does not consume quota.

Use the Supabase SQL editor with the database operator role to correlate incidents by auction, account or request UUID. The private audit table records a timestamp, account UUID, auction UUID, request UUID, allowlisted offer kind and outcome. It contains no credentials, tokens, IP addresses, raw errors, request bodies or offer amounts. Member roles cannot read or write these records.

```sql
select occurred_at, actor_id, auction_id, request_id, offer_kind, outcome
from auction_private.offer_audit_events
where auction_id = '<auction UUID>'::uuid
order by occurred_at desc, id desc
limit 100;
```

| Outcome | Recorded when |
| --- | --- |
| `accepted` | A new bid or Buy Now is accepted. Replaying an accepted request leaves the original event intact. |
| `seller_cannot_bid` | A seller attempts to bid on or buy their own lot. |
| `rate_limited` | The first attempt over quota in an account’s window. Further throttled attempts in that window return the same code without adding rows. |
| `invalid_offer`, `auction_missing`, `request_conflict`, `auction_not_open`, `buy_now_unavailable`, `bid_too_low` | The database rejects a metered offer attempt. |

The audit trail starts with migration `20261123172000`. Requests rejected before reaching the offer policy, including unauthenticated or ineligible accounts, are outside this audit trail. Unexpected database errors roll back the offer, counter update and audit write together. Deploy the updated offer service alongside the migration so the app can display the new response format.

## Auction closing recovery

A published auction stays in the public `closing` phase from cutoff until the database records its settlement. The offer RPC rejects late bids during this interval. The scheduler runs every 10 seconds and processes up to 30 due auctions per run.

Use the SQL editor in the affected environment with the database operator role. Check the configured job and its recent runs.

```sql
select jobid, active, schedule
from cron.job
where jobname = 'mezatonline-auction-close';

select run.status, run.start_time, run.end_time
from cron.job_run_details as run
join cron.job as job using (jobid)
where job.jobname = 'mezatonline-auction-close'
order by run.start_time desc
limit 10;
```

Measure the backlog using published lots that are still pending after their cutoff. Persistent backlog or repeated failed runs warrants investigation. A single lot within one scheduler interval may be waiting for its normal run.

```sql
select count(*) as overdue_lots, min(ends_at) as oldest_cutoff
from auction_private.auctions
where published and state = 'pending' and ends_at <= statement_timestamp();
```

After correcting the scheduler or database problem, a database operator can run the same closing function directly. It only handles due published lots and skips rows already locked by another worker. The auction row lock and terminal-state check protect against duplicate settlement. Recheck the backlog after each run, and verify the normal schedule resumes.

```sql
select auction_private.close_due_auctions();
```

For staging verification, use an isolated synthetic auction, place an eligible bid, then let the lot expire without invoking the recovery function. Record the scheduler run time, terminal state, order count, and the count of `auction_closed` outbox events. Call `auction_private.close_auction` for that synthetic lot again and confirm both counts remain unchanged. Keep buyer and seller details out of the handoff.

## Related docs

- [conventions.md](conventions.md) — errors at boundaries
- [architecture.md](architecture.md) — trust boundaries
- [testing.md](testing.md) — what tests omit from logs
