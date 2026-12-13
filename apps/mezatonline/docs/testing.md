# Testing and verification

## When to read

Read this before running the local gate, adding a unit or acceptance test, or deciding what a green CI run does and does not prove. Local setup is in [development.md](development.md). Manual feature steps belong under `docs/testing/manual/` when a feature needs steps beyond automation.

Run these commands from the DevHub Showcase root with the Node and pnpm versions in its root `package.json`. The app uses [Vitest](../vitest.config.mjs) and [Playwright](../playwright.config.mjs) configs beside its [manifest](../package.json).

## Standard checks

```sh
pnpm install --frozen-lockfile
pnpm turbo run typecheck lint test --filter=mezatonline...
pnpm --filter mezatonline build
```

`pnpm --filter mezatonline test` runs the fixture-free unit suite. The [root Vitest config](../../../vitest.config.mts) also includes it as the `mezatonline` project, which you can run with `pnpm exec vitest run --project mezatonline`. Use the Mezatonline [Supabase project](../supabase) for local integration checks.

- `pnpm --filter mezatonline test:db` needs local PostgreSQL with the app migrations.
- `pnpm --filter mezatonline test:e2e` needs the local Supabase services, an app build, Chromium, and a local Supabase admin key in `MEZATONLINE_TEST_SUPABASE_ADMIN_KEY`.
- `pnpm --filter mezatonline test:visual` runs the responsive browser checks.

## CI and standalone history

The workspace workflow runs the app's unit task and builds the app through Turbo. Use the local commands above for database and browser checks. The original standalone project ran those checks in separate Supabase jobs. The [standalone CI run](https://github.com/yusufyilmz/mezatonline/actions/runs/45249093499/job/137953611902) records historical startup, build and test timings.

## App acceptance tests

| File | Needs | Covers |
| --- | --- | --- |
| `tests/db/*.test.mjs` | Local Supabase Postgres | RPCs, locking, marketplace and catalog |
| `tests/e2e/*.spec.mjs` | Local Supabase, app build, Chromium and admin key | Marketplace journeys |
| `tests/visual/*.spec.mjs` | Local Supabase, app build, Chromium and admin key | Localized page screenshots |

The app's [Vitest config](../vitest.config.mjs) discovers app and test-directory unit files. The explicit `db` project runs `tests/db/**`. Keep hosted checks separate from the local database suite.

## Colocated unit tests

Match the source file's basename, for example `parse-offer.test.ts` beside `parse-offer.ts`. For package logic, run the owning package's tests, for example `pnpm --filter @shared/mezatonline-lib test`. App-wide acceptance tests live in the app's `tests/` directory.

## Choose meaningful tests

| Change                  | Useful verification                                              |
| ----------------------- | ---------------------------------------------------------------- |
| Auction RPCs and RLS    | DB suite: bid, buy-now, idempotency, close, pilot denial         |
| Offer services          | Package tests plus repository mocks where appropriate            |
| UI auction panel        | Browser suite or manual steps under `docs/testing/manual/`       |
| Auth and pilot metadata | Denied access for non-pilot users                                |
| i18n copy               | Snapshot or explicit string tests where behavior depends on copy |
| New package export      | `pnpm check:exports`, `pnpm generate:catalogs`, typecheck        |
| Documentation           | Relative links, executable commands, current source claims       |

Use existing fixtures and synthetic accounts (`@example.test`). Add regression coverage for behavior changes, not tests that merely repeat implementation details. Never weaken Biome or TypeScript settings to hide a failure. Do not log credentials, tokens, or raw bodies from tests.

## Focused runs

```sh
pnpm --filter mezatonline test:db tests/db/auction-db.test.mjs
pnpm --filter @shared/mezatonline-lib test
pnpm --filter mezatonline test:e2e tests/e2e/auction.spec.mjs
```

Targeted tests help diagnosis; run the broader checks from the table above before claiming the change is verified.

## Browser pilot environment

`tests/e2e/auction.spec.mjs` creates pilot users with the local Supabase admin API, runs setup SQL through `psql`, and exercises the auction panel. Both Playwright suites use port 3100 by default and start the production build. Set `MEZATONLINE_TEST_APP_URL` to use a running local app instead. `pnpm --filter mezatonline test:visual` passes `--no-deps`, so it does not run the E2E project. A full Playwright run waits for E2E cleanup, then runs the visual projects with up to two workers.

| Variable                              | Role                                      |
| ------------------------------------- | ----------------------------------------- |
| `MEZATONLINE_TEST_APP_URL`            | Optional override for a running local app |
| `MEZATONLINE_TEST_DATABASE_URL`       | Postgres for setup SQL                    |
| `NEXT_PUBLIC_SUPABASE_URL`            | Same as local app                         |
| `MEZATONLINE_TEST_SUPABASE_ADMIN_KEY` | Service role for user provisioning only   |

Install Chromium with `pnpm --filter mezatonline exec playwright install chromium`. Use the [browser setup and route checklist](testing/manual/pilot-accessibility.md) to build the app and configure local test credentials.

## Manual guides

- [Seller reputation](testing/manual/seller-reputation.md) covers review eligibility, reputation changes, and auction screening.
- [Pilot winner checkout](testing/manual/winner-checkout.md) covers bidding, Buy Now, retries, and order privacy.
- [Auction and policy moderation](testing/manual/auction-moderation.md) covers the scoped queues, holds, and approval audit.
- [Member account dashboard](testing/manual/account-dashboard.md) covers member navigation, private order history, and optional business verification.
- [Approved auctions feed](testing/manual/approved-auctions.md) covers publication visibility, filters, pagination, and storefront links.
- [Member likes and following](testing/manual/member-engagement.md) covers public counts, private saved activity, and reversible engagement.
- [Auction submissions](testing/manual/auction-submissions.md) covers owner requests, staff decisions, and publication.
- [Auction detail](testing/manual/auction-detail.md) covers published lot details and bidding controls.
- [Favorites and seller follows](testing/manual/marketplace-saves.md) covers private activity and unavailable entries.
- [Interface icons](testing/manual/interface-icons.md) covers localized names, direction and display preferences.
- [Visual sign-off](testing/manual/visual-sign-off.md) covers cross-page screenshots, contrast, keyboard access, reduced motion and CLS.
- [Account screens](testing/manual/account-screens.md) covers sign-in, profile settings, seller verification and shared marketplace controls.
- [Buyer catalog](testing/manual/buyer-catalog.md) covers category navigation, keyboard and touch filter selection, pagination, and empty and error states.
- [Moderation queues](testing/manual/moderation-queues.md) covers seller verification and item review history.
- [Member storefront](testing/manual/member-storefront.md) covers localized profile URLs, privacy, and the public item page.
- [Seller listings](testing/manual/pilot-catalog-drafts.md) covers classification, photo uploads, cover order, empty and long inventories, and review-status copy.

Add user-visible verification notes under `docs/testing/manual/` when a feature needs steps beyond automated tests. Link from the relevant PR or Notion task. Product docs are on [Notion](https://app.notion.com/p/Mezatonline-41f31f7bdb5680088a79de7c044be391).

## Diagnose failures

1. Reproduce with the same Node version and `pnpm install --frozen-lockfile`.
2. Identify whether the failure is lint, types, build, Supabase start, database tests, or browser startup.
3. Run the affected test in isolation.
4. For database tests, confirm the Mezatonline stack is running, its migrations are applied, and `psql` is on `PATH`.
5. For browser tests, confirm local Supabase is ready, the app is built and the test admin key is exported. If you set `MEZATONLINE_TEST_APP_URL`, confirm the app is listening there.
6. Fix the cause and rerun affected checks. Keep unrelated failures visible in the PR.

## Report results precisely

Distinguish local checks, GitHub CI, manual pilot review, and hosted-environment validation. State commands run, outcomes, and blockers. A documentation-only change may be reviewed structurally without executing the app, but say so explicitly.

## Related docs

- [development.md](development.md) — prerequisites and daily commands
- [conventions.md](conventions.md) — where tests live
- [architecture.md](architecture.md) — what CI does not deploy
- [docs/README.md](README.md) — documentation index
