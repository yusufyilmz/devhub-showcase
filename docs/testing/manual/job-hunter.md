# Job Hunter manual testing

**Scope/status:** Local MVP. Verify the configured provider, scheduled worker and browser delivery in a disposable preview before rollout.

**Prerequisites:** Apply the Job Hunter migration to a disposable Supabase database. Use two confirmed test accounts and add a fictional CV with a few job-relevant achievements to the first account. Configure `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`, and a `JOOBLE_COUNTRY_KEYS` JSON object with an authorized key for each tested country (for example, `{"gb":"…"}`). Adzuna commercial or ongoing use requires the appropriate provider agreement. Configure the app's existing OpenAI and rate-limit settings. For push, set `JOB_PUSH_SUBJECT`, `JOB_PUSH_PUBLIC_KEY`, and `JOB_PUSH_PRIVATE_KEY` and use a secure browser. For unattended discovery, configure a dedicated preview `CRON_SECRET` of at least 32 characters, then follow the Vault and Cron instructions in [job-hunter-cron.sql](../../../supabase/setup/job-hunter-cron.sql). Enter secrets through the environment or Vault.

Use [shared setup and result rules](index.md#before-you-start). Replace the sample hostname with the deployed preview or local app origin. Each external test scan consumes provider requests and can use the configured AI model.

**Manual result:** Not run against live providers or a deployed preview.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Job Hunter](http://localhost:3000/studio/jobs) | `/studio/jobs` | In Settings, open **Create a saved search**, enter a job title and market, enable scheduled discovery, and click **Save search**. Create a second paused search. | Both searches appear after reload, with their own schedule, filters and threshold. | Not run |
| 2 | [View scan history](http://localhost:3000/studio/jobs) | `/studio/jobs` | Close the app, wait for Cron, then reopen Settings and inspect **Scan history**. | The enabled search records examined vacancies and new matches. The paused search has no run. | Not run |
| 3 | [Inspect matches](http://localhost:3000/studio/jobs) | `/studio/jobs` | In Discover, use the text filter, expand **Job details and CV match**, click **Save job**, then use **Dismiss** and **Restore** on another result. | Match reasons are shown. Saved and dismissed states persist. Repeated scans do not create duplicate matches. | Not run |
| 4 | [Review alerts](http://localhost:3000/studio/jobs) | `/studio/jobs` | Select **In-app alerts** in Discover. Then in Settings click **Enable on this device**, allow notifications, and wait for a new above-threshold match. Click **Disable on this device** and repeat. | The inbox works independently. A new match sends one browser alert to the opted-in device. Disabling the device leaves the inbox available. | Not run |
| 5 | [Prepare an application](http://localhost:3000/studio/jobs) | `/studio/jobs` | Click **Prepare with CV**. In Applications, expand **Review application draft**, edit the summary, click **Save draft edits**, and click **Download saved tailored CV PDF**. | The private draft contains editable copy. The PDF uses the saved summary. A profile revision change requires a fresh draft. | Not run |
| 6 | [Track an application](http://localhost:3000/studio/jobs) | `/studio/jobs` | Click **Open application site**. Return to Applications and change **Application status** to Applied. Reload and open the site again. | The original provider link opens, the tracker persists, and reopening preserves Applied. Submission takes place on the destination site. | Not run |
| 7 | [Verify private access](http://localhost:3000/studio/jobs) | `/studio/jobs` | Sign in as the second account. Open Job Hunter and try the first account's tailored PDF URL. Sign out and revisit the dashboard. | The second account sees its own data. The first account's tailored PDF is inaccessible. A signed-out visitor is sent to login. | Not run |
| 8 | [Exercise source failure](http://localhost:3000/studio/jobs) | `/studio/jobs` | Remove one provider key from the disposable environment, wait for an enabled search, and inspect **Scan history**. Restore the key and check the next scan. | The run identifies the unavailable provider. The other source can still contribute matches. | Not run |

## Automated verification

- [Desktop and mobile saved-search browser flow](../../../apps/my-dev-studio/uitests/e2e/studio/jobs/job-hunter.spec.ts)
- [ChatGPT research paste, preview and review](chatgpt-job-import.md)
- [Migration test in the unit suite](../../../packages/lib/src/db/rls/job-hunter.test.ts)

- [Provider normalization, filtering, and deduplication](../../../packages/lib/src/services/jobs/discovery.test.ts)
- [Cancellable job operations route](../../../apps/my-dev-studio/app/api/jobs/route.test.ts)
- [Cron authentication and delivery route](../../../apps/my-dev-studio/app/api/cron/jobs/route.test.ts)
- [Database ownership, lease, application, and alert checks](../../../supabase/tests/job-hunter.sql). Run with `psql -v ON_ERROR_STOP=1 -f supabase/tests/job-hunter.sql` against a disposable database with the migration applied.

Provider APIs offer market-specific coverage and abbreviated vacancy data. Location and title queries run against provider search. Filters that require specific evidence may exclude listings with missing metadata. Jooble update timestamps are displayed as updates. A posted-date filter requires an actual posting date.

On a cache miss the worker makes at most one Adzuna request per eligible scan, and it makes at most one Jooble request, subject to each configured daily budget. Defaults are 100 per day across Adzuna markets and 100 per Jooble market. Adjust `ADZUNA_DAILY_LIMIT` and `JOOBLE_DAILY_LIMIT` to match the authorized accounts. The worker scores up to five new or changed matches per scan. Discover displays the most recent 250 matches and keeps saved jobs available separately.

With Redis configured, identical Adzuna searches share normalized provider results across accounts before private filtering or CV matching. Entries expire after four hours by default, or 15 minutes for empty results. Set `ADZUNA_CACHE_TTL_SECONDS=0` to disable caching. Cache hits use no Adzuna quota. Set `ADZUNA_DAILY_LIMIT` to the daily budget for the credential in this environment.

MyDevStudio requires `REDIS_URL` (HTTPS REST endpoint) and `REDIS_TOKEN` on Vercel Preview and Production. Keep Vercel system environment variables enabled so the app can detect the deployment environment. Schema validation checks configuration before the app starts. Verify actual connectivity separately.

## Job Hunter actions

On [Job Hunter](http://localhost:3001/studio/jobs) at `/studio/jobs`, add a saved search, pause it, and reload. The search should stay paused. Saving searches, updating application status, and changing notification preferences use Server Actions. Job draft generation and AI review of LinkedIn imports use the cancellable HTTP route. Hosted manual check **Not run**.
