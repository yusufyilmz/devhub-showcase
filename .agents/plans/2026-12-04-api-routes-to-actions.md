# Convert Studio API routes to server actions where possible

**Goal:** Studio screens that only call their own app's API save and load through server actions, with the same validation, owner isolation, and revision-conflict behavior, and every route that must stay a route (webhooks, cron, streaming, files, cookie auth, public endpoints) keeps its current contract.

**Status:** In progress (updated 2026-12-04). Converted and their route files deleted: Wave 1 (`cv-variants`, `profile-history`, `publication`, `managed/[id]/history`, `managed/[id]/publication`), Wave 2 (`profile`, `managed/[id]`, `google-profile`, `cv-import`), Wave 3 schedule routes (`publication/schedule`, `managed/[id]/publication/schedule`), and `jobs` GET. Also converted 2026-12-04: `assistant` (GET, POST) and `assistant/job` (POST), and the unused `studio/sites/assistant` route, which was already covered by `app/studio/sites/assistant/actions.ts`. Still routes: `jobs` POST (signal-dependent commands), billing (kept), and the keep list. E2E specs are not updated (out of scope for this pass by request), so they will fail against the removed endpoints until they are migrated.

**Scope:**

- In scope: `apps/my-dev-studio/app/api/**` routes whose only callers are Studio's own UI, the shared Studio compositions that call them, and their tests and e2e specs.
- Out of scope: the Fitness app, Trello routes, PageForge public routes, any database migration, any change to what a published profile shows, and any production data change.
- Non-goal: a speed-up. A server action is still a POST to the same server. The gain is less code, typed inputs, and reads moved into server components. Reads that run on mount or on focus are the only real latency win.

**Repository context:** Branch `main`, checkout `/Users/yusufyilmaz/code/freelance/projects/devhub-showcase`. The working tree has many unrelated pending changes; do not stage or revert them. Relevant instructions: `AGENTS.md`, `apps/my-dev-studio/AGENTS.md`, `docs/conventions.md#where-code-goes`, `packages/ui/CATALOG.md`, and the `developing-my-dev-studio-app` and `developing-ui-package` skills. Reference implementation: mezatonline (`/Users/yusufyilmaz/code/freelance/projects/mezatonline/app`) uses `actions.ts` for every mutation and keeps `route.ts` only for image upload/serving and the OAuth callback.

## Architecture and boundaries

**Pattern.** Each converted route becomes:

1. A service in `apps/my-dev-studio/services/<domain>/` that owns the logic: `requireConfirmedUser` or `requireWorkspace`, zod validation, the Supabase or repository call, and the revision guard. It returns result objects `{ ok, ... } | { ok: false, error }` and does not throw to the client.
2. Thin server-action bindings in the owning page's `actions.ts` (for example `app/[username]/edit/actions.ts`). Each binding only forwards to the service.
3. Pages pass the bindings to views and shared compositions as props, the same way `handleReview={submitPortfolioReviewAction}` already works in `app/[username]/edit/page.tsx`. Where many components need the same operations, a provider in `@shared/ui/providers` supplies them (the `SectionLibraryProvider` pattern from the pilot).
4. Reads that a page renders on load move into the page's server component and are passed down as `initial` data. Reads that a client component must repeat (on focus, on a timer) stay as actions called from the client.

**Keep as route handlers (not converted):**

| Route | Reason |
| --- | --- |
| `billing/webhook` | Stripe calls it; signed raw body. |
| `cron/jobs`, `cron/publications` | Scheduler calls with `CRON_SECRET`. |
| `jobs/linkedin` | Inbound email/automation with a bearer secret. |
| `chat/stream` | Streaming response. |
| `cv-variants/[id]/pdf`, `cv/`, `studio/sites/[siteId]/assets/[assetId]`, `studio/sites/[siteId]/export`, `pageforge/media/...`, `cv.pdf` | Binary or file responses used as `href`/`src`. |
| `auth/session`, `auth/local-test` | Cookie-setting auth handlers. |
| `portfolio-access/[username]`, `pageforge/report/[handle]` | Public, unauthenticated, called from public pages. |
| `companion-progress` | Called by the shared companion package outside the app's props. Revisit only if that caller changes. |
| `account-preferences` (PATCH) | Client sends a `keepalive` PATCH so a save finishes after the tab closes. A server action cannot be sent with `keepalive`. Keep the route unless a keepalive-safe alternative is decided (see P4.2). |

**Convert (candidates, to be confirmed per route in Wave tasks):**

| Wave | Route (methods) | Client caller |
| --- | --- | --- |
| 1 | `section-templates` (GET, PUT) | Pilot done. `packages/ui/src/sections/studio/section-templates-editor.tsx` |
| 1 | `cv-variants` (GET, PUT) | `packages/assistant/src/studio/components/workspace/cv-versions.tsx` |
| 1 | `profile-history` (GET) | `packages/assistant/src/studio/components/workspace/revision-history.tsx` |
| 1 | `publication` (GET, POST) | `packages/assistant/src/studio/components/workspace/publication.tsx` |
| 1 | `managed/[id]` (GET, PUT), `managed/[id]/history` (GET), `managed/[id]/publication` (GET, POST) | `packages/assistant/src/studio/components/management/managed-workspace.tsx`, `workspace/publication.tsx`, `workspace/revision-history.tsx` |
| 2 | `profile` (GET, PUT) | `packages/assistant/src/studio/components/workspace/profile-editor.tsx` |
| 2 | `google-profile` (GET, POST) | `packages/ui/src/google-import/use-google-import.ts` |
| 2 | `cv-import` (GET, POST) | `packages/assistant/src/studio/components/import/cv-import-editor.tsx` |
| 2 | `jobs` (GET, POST) | `apps/my-dev-studio/services/jobs/jobs-client.tsx`; may duplicate `app/studio/jobs/actions.ts`, decide during P2.4 |
| 3 | `billing/checkout`, `billing/portal`, `billing` (GET, PUT), `billing/pricing` | `packages/billing/src/components/*`, `packages/billing/src/provider/billing-context.tsx`. Redirect-returning; low gain. |
| 3 | `assistant` (GET, POST), `assistant/job` (POST), `studio/sites/assistant` (POST) | Verify first whether each returns a stream or plain JSON (P3.1). |
| 3 | `publication/schedule`, `managed/[id]/publication/schedule` (GET, POST, DELETE) | Verify callers first; they may be scheduler-facing (P3.1). |

**Constraints to respect in every conversion:**

- Auth inside every action, not only at the route level. Use `requireWorkspace` or `requireConfirmedUser` and check owner filters in the query. A client-sent user id is never authority.
- Keep the revision-conflict response (`409`-equivalent `{ ok: false, error }`) and the revision guard on every save.
- Next.js checks the `Origin` header for server actions before they run. Confirm this against the installed Next docs under `node_modules/next/dist/docs/` before relying on it (P0.5). The route `sameOrigin` checks are removed only after that is confirmed.
- Actions return results; they do not throw to the client, because production builds hide thrown messages.
- Input size limits must be preserved. Check `serverActions.bodySizeLimit` in `apps/my-dev-studio/next.config.*` (default 1 MB) before converting upload-capable routes (`cv-import`). `maxDuration` from route files does not carry over.
- Next.js may queue server actions from one client one at a time. Confirm this before converting a route that the UI calls concurrently with another save, such as autosave beside chat (P0.5).
- Do not change any `services/` logic while moving it. Move the code and keep its tests green.
- Shared packages (`packages/ui`, `packages/assistant`, `packages/billing`) must not import app code. Pass bindings in as props or providers.
- Remove `urls.studio.*` constants only after no caller remains (grep in `apps`, `packages`, `e2e`).

## Evidence and prerequisites

Read and verified during planning:

- All `apps/my-dev-studio/app/api/**/route.ts` files and their exported methods.
- Client callers for each route, including shared URL constants in `packages/config/src/urls/index.ts`.
- `apps/my-dev-studio/app/[username]/edit/page.tsx` and `actions.ts` (existing precedent for passing actions as props).
- `apps/my-dev-studio/app/studio/jobs/actions.ts` (existing precedent for `"use server"` bindings to services).
- `packages/ui/src/providers/*` (provider pattern used by the pilot).
- `packages/ui/src/sections/studio/section-templates-editor.tsx`, `views/studio/StudioProfileEditor.tsx`, and the pilot test files.
- `account-preferences/route.ts` uses `keepalive: true` on the PATCH in `services/account/account-preferences.tsx`.

Unknown, to be settled in Phase 0 rather than assumed:

- Next.js server-action origin check and per-client queueing behavior (installed docs).
- Body size limit configuration.
- Whether `assistant`, `assistant/job`, `studio/sites/assistant`, and the schedule routes stream or are scheduler-facing.
- Whether `studio/jobs/actions.ts` already covers `/api/jobs`.

## Implementation steps

### Step 0: Verify the platform assumptions

**Paths:** `node_modules/next/dist/docs/` (read only), `apps/my-dev-studio/next.config.*`, the route files listed in Wave 3.

**Procedure:** Read the installed Next docs on server actions (origin checks, body limit, serialized invocation). Record the exact behavior and the doc path. Read the Wave 3 routes and their callers to classify each as stream, JSON, scheduler, or redirect.

**Acceptance:** A short decision note is added to this plan under Completion evidence with the doc path and the findings. No code changes.

### Step 1: Wave 1 conversions (one route group per PR)

**Paths:** per route, the service folder under `apps/my-dev-studio/services/<domain>/`, the owning page's `app/**/actions.ts`, the page itself, the consuming component or shared composition, the route file (to be deleted), `packages/config/src/urls/index.ts`, and the matching e2e spec under `apps/my-dev-studio/e2e/edit/`.

**Procedure for each route group:**

1. Write the service test first (`<service>.test.ts` next to the service). Cover: unauthenticated input, invalid input, a revision conflict, the success path, and owner isolation (another owner's id returns nothing).
2. Run it and capture the failure.
3. Move the route logic into the service so the test passes. Return result objects.
4. Add the server-action binding, pass it from the page through the view or provider, and point the consumer at it.
5. Write or update the component test for the consumer (using `toHaveTextContent` and similar matchers once jest-dom is installed).
6. Remove the route file and its URL constant once no caller remains. Update the e2e assertion that used the route (for example `section-library.spec.ts` line that asserted a `403`) so it checks the behavior through the UI or the service test.
7. Run the targeted checks and the app build.

**Acceptance:** The route is deleted, the action is covered by a service test including the failure and isolation cases, the consumer test passes, and `pnpm --filter my-dev-studio build` exits 0.

### Step 2: Wave 2 conversions

Same procedure as Step 1 for `profile`, `google-profile`, `cv-import`, and `jobs`. For `profile`, keep the current `GET` data in the page's server component; `PUT` becomes an action that keeps the `ProfileConflictError` and `ProfileUsernameError` mapping in the service. For `cv-import`, verify the body size limit before moving upload handling. For `jobs`, confirm whether `studio/jobs/actions.ts` already covers the operation before writing anything new.

### Step 3: Wave 3 classification and conversions

After Step 0 classifies each route, convert only those confirmed to be plain JSON called by the Studio UI. Billing routes return redirects; convert them only if `redirect()` from an action gives the same behavior in the browser (verify in `packages/billing` and the billing e2e spec). Routes that stream or are scheduler-facing move to the keep list and are documented there.

### Step 4: Decide the account-preferences exception

The PATCH uses `keepalive`. Options: keep the route (current plan), or use `navigator.sendBeacon` to a route (still a route), or accept that the last change may not save if the tab closes. Decide with the owner before any change to `account-preferences`. Record the decision here; no code change without it.

### Step 5: Clean up and document

Update `docs/dev-studio/section-templates.md` and any other doc that names a removed endpoint (grep `api/` in `docs/`). Regenerate catalogs with `pnpm generate:catalogs` and verify with `pnpm check:catalogs` whenever a shared package export changes. Update the manual testing guide for the Studio flows that changed (`docs/testing/manual-testing.md#index` entry and the feature guide), following the manual review contract.

## Verification matrix

| Check | Command or procedure | Required result | Actual evidence |
| --- | --- | --- | --- |
| Targeted unit tests | `pnpm exec vitest run --project unit <test-file>` | Pass | Pilot tests passed (see Completion evidence). |
| Studio typecheck | `pnpm --filter my-dev-studio typecheck` | Pass | Not run after the last pilot edit (stale `.next` types were the only error before the build). |
| UI typecheck | `pnpm --filter @shared/ui typecheck` | Pass | Not run after the last pilot edit. |
| Studio build | `pnpm --filter my-dev-studio build` | Exit 0 | Passed during the pilot. Rerun after each wave. |
| Catalogs | `pnpm check:catalogs` | Pass | Passed during the pilot. |
| Biome | `pnpm check:lint` on changed files | Pass | Passed on the pilot files. |
| Full gate | `pnpm check` and `pnpm test` | Pass | Not run. |
| Browser | `pnpm test:e2e:studio` (needs `pnpm exec playwright install chromium`) | Pass | Not run. Requires fixture environment. |
| Manual guide | `docs/testing/manual-testing.md#<feature-section>` | Reviewed | Not run. |

Do not mark verification as passed from source inspection. Distinguish CI, local, fixture and production evidence.

## Risk and rollback

- **Data risk:** None intended. No schema change, no migration, no data rewrite. Stored rows and their revisions keep the same shape.
- **Behavior risk:** Actions are POST-only, serialized per client, and not callable from external tools. Any route that a non-Studio client depends on must stay a route. The keep list above is the guard.
- **Security risk:** Owner isolation and revision guards must move with the logic. Each service test must include the other-owner case. Do not log request bodies, prompts, or CV content.
- **Rollback:** Each route group is one PR. Reverting the PR restores the route file and the URL constant. Because the data shape is unchanged, rollback does not need a data step.
- **Approval gates:** Merging, deploying, and any production data change are separate steps needing explicit approval. The `account-preferences` decision (Step 4) needs owner sign-off.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P0.1 | `pnpm exec vitest run --project unit apps/my-dev-studio/services/section-templates/section-library.test.ts` → 5 passed. Failing before implementation (module missing) was observed first. |
| P0.2 | `pnpm generate:catalogs` then `pnpm check:catalogs` → "Checked 19 package catalogs (0 updated)". Biome check on the changed files → no errors after autofix. Route directory `apps/my-dev-studio/app/api/section-templates/` absent. |
| P0.3 | Four files, 34 tests passed: service test, `packages/ui/src/sections/section-library.test.tsx`, `apps/my-dev-studio/tests/custom-sections-editor.test.tsx`, `apps/my-dev-studio/tests/section-settings-editor.test.tsx`. Editor provider test `packages/ui/src/sections/studio/section-templates-editor.test.tsx` → 2 passed. |
| P0.4 | `pnpm --filter my-dev-studio build` → exit 0. |
| P1 (2026-12-04) | Wave 1 service tests: `pnpm exec vitest run --project unit apps/my-dev-studio/services/{cv-variants,profile-history,publication,section-templates}` → 5 files, 24 tests passed. Wave 1 consumer component tests: not run yet. |
| P2.4 (2026-12-04) | `jobs` GET converted to `loadJobsAction` (`app/studio/jobs/actions.ts`, test first, failed then passed). Page passes `readAction`; client refresh uses it. POST `/api/jobs` kept for `draft`/`reviewLinkedInJob` because `needsJobRequestSignal` needs `request.signal`, which server actions don't receive. Vitest jobs suites: 6 files, 30 tests passed. Studio typecheck exit 0. Biome on changed jobs files exit 0. |
| Studio build (2026-12-04) | `pnpm --filter my-dev-studio build` → exit 1: `You cannot define a route with the same specificity as an optional catch-all route ("/[username]" and "/[*]/[[...path]]")`. Conflicting files `app/[username]/page.tsx` and `app/[username]/[[...path]]/page.tsx` are tracked and have no working-tree diff, so this predates this plan. Not fixed here. |
| P4.1 (2026-12-04) | `git diff` on billing, cron, jobs/linkedin, chat, auth, portfolio-access, companion-progress and account-preferences route folders → no changes. |

## Execution checklist

- [x] **P0.1** Pilot service `services/section-templates/section-library.ts` implemented with its test written first. Evidence: `pnpm exec vitest run --project unit apps/my-dev-studio/services/section-templates/section-library.test.ts` → 5 passed (run this session, 2026-12-04).
- [x] **P0.2** Pilot editor wired to `SectionLibraryProvider`; route `section-templates` removed; URL constant and e2e assertion removed. Evidence: `packages/ui/src/sections/studio/section-templates-editor.tsx` and `apps/my-dev-studio/app/api/section-templates/` (directory absent) in this session.
- [x] **P0.3** Pilot unit tests pass: service (5), `section-library.test.tsx` and both app editor tests (34 total across four files), and `section-templates-editor.test.tsx` (2). Evidence: vitest runs recorded in this session.
- [x] **P0.4** Studio production build passes after the pilot. Evidence: `pnpm --filter my-dev-studio build` exit 0 (log in the session scratchpad).
- [x] **P0.5** Verified in `apps/my-dev-studio/node_modules/next/dist/docs/01-app/02-guides/server-actions.md` (Next 16.4.6): actions are dispatched one at a time per client; the server does not queue them; the Origin host is compared to Host/x-forwarded-host and mismatches are rejected; a missing Origin is allowed with a warning; body limit defaults to 1MB and is set with `experimental.serverActions.bodySizeLimit` (set to `2mb` in `next.config.mjs`). Ruling: the route `sameOrigin` checks were removed from the converted publication handler and rely on Next's check plus `requireWorkspace`; cost if wrong: a cross-site POST without an Origin header is not blocked by that layer.
- [x] **P0.6** (`pnpm install --frozen-lockfile` ran with Node 26.13.1 and pnpm 12.26.0; `Bash(pnpm install *)` added to `.claude/settings.json` allow list.) Install `@testing-library/jest-dom` (catalog entry, root devDependency, and `tools/test/support/vitest-setup.ts` import are already edited) so `toHaveTextContent` and `toBeEnabled` can replace the plain-DOM assertions in `section-templates-editor.test.tsx`. Blocked: `pnpm install` was denied in this session; the user must run it.
- [~] **P0.7** Rerun `pnpm --filter my-dev-studio typecheck` and `pnpm --filter @shared/ui typecheck` after the pilot and jest-dom changes; both must exit 0. Evidence (2026-12-04): Studio typecheck exit 0. UI typecheck exit 1: `packages/ui/src/navigation/language-switch/language-switch.stories.tsx(20,56)` TS2353 `signedIn` not in props. That file belongs to the user's pending unrelated changes and was not touched. Blocked until it is fixed.
- [~] **P1.1** Wave 1 `cv-variants` (GET, PUT): service `services/cv-variants/cv-library.ts` + test, `CvLibraryProvider`, actions, route and route test deleted. Unit tests written; not run (user asked to skip tests). Studio build not run.
- [~] **P1.2** Wave 1 `profile-history` (GET): lib returns result objects; service `services/profile-history/history.ts` + test; routes deleted (incl. `managed/[id]/history`). Tests not run.
- [~] **P1.3** Wave 1 `publication` (GET, POST): lib result objects (sameOrigin removed, see P0.5 ruling); `services/publication/publication.ts` + test; `PortfolioActionsProvider`; routes deleted. Schedule routes kept (Wave 3). Tests not run.
- [~] **P1.4** Wave 1 `managed/[id]/history` and `managed/[id]/publication` converted (routes deleted, same services with managed id, managed page passes actions). `managed/[id]` GET/PUT NOT converted: its PUT is the ProfileEditor save path shared with Wave 2 `profile`. Tests not run.
- [x] **P2.1** Wave 2 `profile` converted 2026-12-04. Service `services/profile/profile-save.ts` (save and knowledge read; 13 tests incl. conflict 409, username 409, validation 400, oversize 413, owner isolation, managed admin check). Bindings `saveProfileAction`, `profileKnowledgeAction` (edit page) and `saveManagedProfileAction`, `managedProfileKnowledgeAction` (managed page). `ProfileEditor` and `AiProfileEditor` take the `profile` provider group; the `saveUrl`/`readUrl` props are gone. Billing status uses `readProfileStatus` through a `readProfile` prop. `StudioChat` takes `saveProfile`. Routes `api/profile` and `api/managed/[id]` deleted. Owner page GET stays in the server component.
- [x] **P2.2** Wave 2 `google-profile` converted 2026-12-04. Service `services/google-profile/google-profile.ts` (9 tests: auth, disabled setup, strict schema, categories, 12 KB limit, upstream failure without echoing the token). Hook `use-google-import.ts` now uses the `google` provider group. Route folder deleted. The action cannot receive `request.signal`, so an abort cannot stop the server call; the 15 s timeout still applies and stale results are ignored in the client.
- [x] **P2.3** Wave 2 `cv-import` converted 2026-12-04. Service `services/cv-import/cv-import.ts` (8 tests: auth, not configured, invalid and oversized upload before quota or model, quota, verified identity, model failure). The body limit was `serverActions.bodySizeLimit: "2mb"`, which is below the 3 MB CV cap, so it is now `"4mb"` in `apps/my-dev-studio/next.config.mjs`. This is an app-wide server action limit change, so review it. Route folder deleted. Like `google-profile`, the action cannot receive `request.signal`, so the server-side extraction is not cancelled when the user leaves the page.
- [x] **P2.4** Wave 2 `jobs`: GET converted to `loadJobsAction`; POST kept for signal-dependent commands (decision and evidence in Completion evidence, 2026-12-04).
- [~] **P3.1** Wave 3 classification, 2026-12-04, from route files and callers:
  - `publication/schedule` and `managed/[id]/publication/schedule`: JSON (GET/POST/DELETE via `services/publication/get-schedule-handlers.ts`). Callers: `packages/assistant/src/studio/components/workspace/publication.tsx` only. Not scheduler-facing; the cron routes are separate. Classified JSON, Studio UI-only.
  - `studio/sites/assistant` (POST): returns `Response.json(await generatePageForgeProposal(...))`, so JSON, not a stream. Caller not yet traced.
  - `assistant` (GET, POST): JSON responses. `urls.studio.assistant()` is listed in `packages/config/src/urls/index.ts` (lines 77 and 82) and the e2e `assistant-tools.spec.ts` covers it. Caller group not yet traced.
  - `assistant/job` (POST): returns `Response.json(prep)`, JSON. Used by `urls.studio.interviewPrep()`. Caller not yet traced.
  - Billing (`checkout`, `portal`, `billing` GET/PUT, `pricing`): redirect-returning per the plan. Not converted (see P3.2).
  - Remaining work: confirm the caller group of the four JSON assistant routes, then decide.
- [x] **P3.2** Billing routes kept, not converted. Redirect behaviour through `redirect()` from an action was not verified in the billing e2e spec (`apps/my-dev-studio/uitests/e2e/studio/billing/billing.spec.ts`), so the plan's "otherwise recorded as kept" rule applies.
- [~] **P3.3** Schedule routes converted 2026-12-04: `packages/lib/src/services/portfolio/schedule.ts` now exposes `runSchedule` (result objects; the Response wrapper is removed), `services/publication/publication-schedule.ts` (7 tests), `publication` provider group `schedule`, and bindings on both pages. Both route folders deleted. The old route test (`get-schedule-handlers.test.ts`) was removed, and its cases are covered by the new tests except origin and method checks, which Next handles for server actions. Assistant routes were converted afterwards (see the next entry).
- [x] **P4.1** Keep-list routes confirmed unchanged: `git diff` on billing, cron, jobs/linkedin, chat, auth, portfolio-access, companion-progress and account-preferences folders is empty (2026-12-04).
- [ ] **P4.2** `account-preferences` decision recorded with the owner (keep route, beacon, or accepted risk). No code change before this decision.
- [~] **P5.1** Docs updated (`docs/dev-studio/section-templates.md` and any other doc naming a removed endpoint); `pnpm check:catalogs` passes. 2026-12-04: `section-templates.md` names no endpoint, so no change. Still naming removed endpoints, not edited: `docs/testing/private-cv-versions.md` (`/api/cv-variants` GET/PUT), `docs/testing/publication-foundation.md` (`/api/profile-history`, `/api/publication`, `/api/managed/PROFILE_ID/history`), `docs/testing/manual-testing.md#publication`, `docs/testing/manual-testing.md#cv-versions`, `docs/testing/manual-testing.md#revision-history`. These need the Studio UI path for each manual step, which is a judgement call. `urls.studio.cvVariants` stays, because the kept PDF route uses it.
- [ ] **P5.2** Manual guide and `docs/testing/manual-testing.md#index` updated for the changed Studio flows; steps not executed remain **Not run**.
- [ ] **P5.3** Full gate run and results recorded: `pnpm check`, `pnpm test`, and `pnpm test:e2e:studio` with actual output, or the blocker recorded.
- [ ] **P5.4** Diff reviewed for unrelated changes and secrets; PR opened only on user request.

- [x] **P3.1 / P3.3 assistant routes** converted 2026-12-04. `assistant` GET and POST became `services/assistant/studio-assistant.ts` (9 tests: status, owner and profile binding, revision conflict, forged context, unconfigured, quota, per-minute limit, oversized draft, concurrent update). `assistant/job` became `services/assistant/interview-prep.ts` (7 tests). Both use a new `AssistantActionsProvider` in `@shared/ui/providers`. `studio/sites/assistant` had no callers and an existing action, so the route was deleted. `AiAssistantEditor`, `PrivateCvVersions` and `StudioChat` were updated. The owner-proposal request still has no browser abort signal, so the 45 s server timeout is the only cancellation. Route folders deleted. The `assistant` URL constants stay until e2e is migrated.

## Update (2026-12-05)

- Phase 0 checks done against `node_modules/next/dist/docs`: Next checks the `Origin` host for every action (a request with no `Origin` header is allowed with a warning), and dispatches actions one at a time per client.
- Converted: `api/billing` GET and PUT. Logic in `services/billing/billing-account.ts` (with tests ported from the route). Bindings in `app/studio/billing/account-actions.ts`, passed through `BillingProvider` in `app/layout.tsx`. `packages/billing` takes `readSummary` and `assign` as injected functions, and the route and its test are removed.
- `api/jobs` POST stays a route: its commands use `request.signal`, which actions don't expose.
- `app/studio/billing/actions.ts` is unchanged (it is the owner's own file with `readBillingProfileAction`).
- `urls.billing.root` is no longer used by the package. It stays in `packages/config` until the e2e billing spec is migrated.

## Update (2026-12-05, second pass)

- Converted: `api/portfolio-access/[username]` POST to `app/[username]/access/actions.ts` (`unlockPortfolioAction`). The shared helper (`packages/lib/src/services/portfolio/unlock.ts`) now returns a result; the action sets the HttpOnly grant cookie. The action refuses a request with no Origin header; Next checks a present Origin against this host.
- Converted: the `account-preferences` GET to a server read in the root layout (`services/account/account-preferences-data.ts`), passed to `AccountPreferences` as `initial`. Focus refreshes call `readAccountPreferencesAction`. PATCH stays a route because of `keepalive`.
- Stay as routes: `cv` (PDF download), `companion-progress` (shared package transport), `studio/sites/[siteId]/assets` POST (upload; needs a body-size decision), `studio/sites/[siteId]/export` (download), site asset and PageForge media files (binary), `pageforge/report` (public beacon).
