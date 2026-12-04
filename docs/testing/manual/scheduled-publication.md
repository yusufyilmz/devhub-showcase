# Reviewed scheduled publication — task 16

**Scope/status:** Implemented checkpoint in draft PR #86. Production rollout is tracked in the [rollout record](../publication-rollout.md). Production execution is not verified. Password protection remains separate and unfinished.

**Prerequisites:** Disposable owner and manager accounts; apply the publication, alias, unlisted and `20261104090000_scheduled_publication.sql` migrations to a disposable database. Configure a recurring worker as described below. Use the [shared setup and result rules](index.md#before-you-start) and replace `test-owner`, `PROFILE_ID` and the hostname with your test records and preview. Editor tabs use their parent editor route.

**Manual result:** Not run. Record environment, commit, tester/date and evidence per step. Local fixture browser checks simulate a due time; they do not prove a real hosted scheduler is running.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Save a fictional draft. Select Review publication; inspect website and public CV changes. | Dirty or stale drafts cannot be scheduled; the reviewed revision is identified. | Not run |
| 2 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Enter a future publication date/time, check the displayed timezone and exact UTC instant, and select Confirm scheduled publication. | Both reviewed snapshots are frozen privately. A pending status appears; existing public content stays unchanged. | Not run |
| 3 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Change the name or title and save again without publishing. Reload. | The pending schedule still identifies the original revision. Later edits remain private. | Not run |
| 4 | [Worker endpoint](https://mydevstudio.vercel.app/api/cron/publications) | `/api/cron/publications` | After the due time, invoke the configured worker with the server-only authorization header. Invoke it again. Do not put credentials in a URL or screenshot. | First successful execution publishes once; repeats do not republish the job. No private document is returned. | Not run |
| 5 | [Published page](https://mydevstudio.vercel.app/test-owner) | `/test-owner` | Open signed out after execution; also download the named CV. | The scheduled reviewed revision appears, rather than the later draft. Both outputs update together. | Not run |
| 6 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Refresh schedule status, review again, schedule a new revision, then replace it with another time. Cancel the pending schedule. | Completed/cancelled status is visible. Only the latest pending schedule can execute; cancelling an old identifier cannot cancel its replacement. | Not run |
| 7 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Schedule again, then immediately publish or withdraw. Try an outdated editor revision. | Immediate publication/withdrawal cancels pending schedules; stale scheduling gets a conflict and requires fresh review. | Not run |
| 8 | [Managed editor](https://mydevstudio.vercel.app/studio/portfolios/PROFILE_ID) | `/studio/portfolios/PROFILE_ID` | Schedule a managed profile, transfer it, and retry as the former manager. In a disposable database also revoke administrator membership before execution. | Transfer cancels pending schedules. Former managers cannot view or change schedules. Revoked management access prevents execution. | Not run |
| 9 | [Worker endpoint](https://mydevstudio.vercel.app/api/cron/publications) | `/api/cron/publications` | Request signed out without a secret; test a forged secret. Simulate storage failure only in a disposable environment. | Unauthorized calls are denied. Storage failure is retryable; atomic rollback prevents a partial website/CV publication. | Not run |
| 10 | [Owner editor](https://mydevstudio.vercel.app/test-owner/edit) | `/test-owner/edit` | Refresh after a failed job. Correct the username/access issue, review the current draft, and create a replacement schedule. Test a nonexistent daylight-saving local time and inspect a repeated-hour UTC instant. | Failures show a safe recovery message. A new reviewed job is required. Invalid clock gaps cannot be silently shifted; the exact selected instant is visible. | Not run |

## Configuration and execution

The prepared migration depends on the publication snapshot function. It creates private schedule storage, owner/current-manager RPCs and a worker RPC restricted to `service_role`. It is not applied to production by this PR. Public and unlisted snapshots are supported; unsupported protected modes are rejected.

The app checks these settings before accepting new schedules; the native database worker itself does not send HTTP requests or store either key. Set **server-only** `SUPABASE_SERVICE_ROLE_KEY` and `CRON_SECRET` (a random value of at least 32 characters), alongside the existing public Supabase URL. Never prefix either secret with `NEXT_PUBLIC_`. Schedule creation fails closed when these settings are absent. Status/cancellation remain available to authorized owners. The service role is used only by the worker, never by editor requests.

The preferred setup is `20261104093457_enable_publication_cron.sql`, which enables Supabase Cron and runs `public.execute_portfolio_schedules()` every minute inside Postgres. It requires the scheduling migration first and stores no HTTP credentials in the cron command. The job is named `mydevstudio-publication-worker`; inspect its runs in the Supabase Cron dashboard. Ordinary app roles cannot read or manage the cron schema. See the official [Supabase Cron guide](https://supabase.com/docs/guides/cron).

As an alternative, configure an authenticated recurring `GET /api/cron/publications` using `Authorization: Bearer <CRON_SECRET>`. Vercel automatically sends this header to configured cron jobs. For a minute-level Vercel scheduler, add the following to the app's `vercel.json` during rollout after checking the plan supports this frequency, or configure an equivalent external scheduler:

```json
{
  "crons": [{ "path": "/api/cron/publications", "schedule": "* * * * *" }]
}
```

The repository cron migration must be applied to activate the native database worker. Do not enable both scheduler transports. Vercel Hobby permits daily jobs; use a plan supporting minute-level jobs or an external scheduler for timely publication. Frequency and timing limitations are documented in [Vercel usage and pricing](https://vercel.com/docs/cron-jobs/usage-and-pricing). Secret authentication, concurrent/duplicate invocation behavior and retry limitations are documented in [Managing Cron Jobs](https://vercel.com/docs/cron-jobs/manage-cron-jobs).

Execution processes up to 50 due jobs per invocation, never before their due time. Jobs may run late if the scheduler is delayed, a profile is locked or the batch is full. Transaction failures return 503 and leave pending jobs safe to retry; the next recurring call retries them. The native job runs again the next minute; Vercel does not automatically retry a failed HTTP invocation. Per-job authorization, namespace or publication errors roll back both outputs and mark that job failed. Refresh status, correct the issue and review/create a new schedule. Cancellation/replacement/manual publication use the same profile lock as execution. A cancellation that loses to an already committed execution cannot undo that publication; inspect status and explicitly withdraw if needed.

Ownership/management changes cancel pending jobs, even if the old identity is later restored. Workers recheck the current manager membership. Completed, cancelled and failed snapshots expire after 90 days when the worker runs; the editor shows the latest ten records. Account deletion cascades to schedules. The scheduled username is part of the frozen snapshot, but an unpublished draft-only name is not reserved: a later conflicting claim causes a visible failed job rather than replacing another portfolio.

## Automated evidence

- [Database authorization, immutable snapshot and rollback checks](../../../packages/lib/src/db/rls/scheduled-publication.test.ts)
- [Schedule API authorization checks](../../../apps/my-dev-studio/services/publication/get-schedule-handlers.test.ts)
- [Worker authorization and safe failure checks](../../../apps/my-dev-studio/app/api/cron/publications/route.test.ts)
- [Desktop/mobile review, DST, draft preservation, execution and cancellation](../../../apps/my-dev-studio/uitests/e2e/edit/scheduled-publication.spec.ts)

Return to the [manual testing index](index.md).
