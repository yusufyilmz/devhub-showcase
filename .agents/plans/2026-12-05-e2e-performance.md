# Studio Playwright: make e2e and visual tests stable and fast

Status: plan, not started. Scope: `apps/my-dev-studio/playwright.config.ts`, `apps/my-dev-studio/uitests/**`, `.github/workflows/e2e.yml` and the e2e job in `.github/workflows/ci.yml`. Playwright `1.65.1`.

## What the investigation found

The suite already runs against a mock backend: `uitests/e2e/fixture-server.mjs` is a fake Supabase (auth + REST + RPC) on port 3101. A new mock server would not help much. The problems are how that mock holds its data and how the suite is set up.

| # | Finding | Evidence | Effect |
| --- | --- | --- | --- |
| F1 | **Mock data is shared and changed in place.** All owners are module-level arrays and `Map`s (`publications`, `schedules`, `passwords`, `usernameAliases`, `publicCvs`, …). Each spec signs in as a fixed owner ID picked by project (`index = mobile ? 1 : 0`). | `fixture-server.mjs:470-516`, e.g. `edit/publication.spec.ts:11-15` | A test that fails partway leaves changed data behind. **Its retry then starts from that changed data and fails again.** This is the main reason tests keep failing. Any two tests that use the same owner also interfere with each other. |
| F2 | **Reset covers only 2 of about 20 owner groups.** `/__test/reset/{desktop,mobile}` restores `starters` only. No other owner can be reset. | `fixture-server.mjs:921-928` | You can't run a spec twice against the same server without restarting it. `--repeat-each` is meaningless. |
| F3 | **Sign-in code is copied by hand into 26 spec files.** Each one builds a fake JWT and the `sb-127-auth-token` cookie itself. | `grep sb-127-auth-token` → 26 files | Copies drift apart, and it is hard to change how test owners are chosen. |
| F4 | **CI runs one worker.** `workers: env.CI ? 1 : 2`, 83 tests × 2 projects (desktop + mobile) = 166 long tests in a row. | `playwright.config.ts` | This is most of the 20–30 min. It only works with one worker because of F1. |
| F5 | **Every test runs on both desktop and mobile**, including ones that don't depend on layout (SEO, publication rules, billing, chat). | projects `desktop-chromium` / `mobile-chromium` both match `**/*.spec.ts` | About 2× the work, and 2× the owner fixtures (the `index` pattern). |
| F6 | **Most specs are one long journey** (1 test per file in `edit/`). They set up state by clicking through the UI before checking anything. | `grep -c '^test('` | Slow, and one late failure means the whole journey is retried. |
| F7 | **Too many artifacts:** `screenshot: "on"` for every test, plus video/trace on retry. | config `use` | Extra I/O on every step and a large report. |
| F8 | **Three server processes start for every run**, including a second production Next server on 3102 that only `home/home.spec.ts` and `examples/examples.spec.ts` use (to test a no-Supabase setup). | config `webServer`, `grep 3102` | Slower startup and memory pressure on a 4-vCPU runner. |
| F9 | **The visual baseline only exists for macOS** (`homepage-desktop-visual-chromium-darwin.png`). CI runs Linux. | `uitests/visual/home/*-snapshots` | The visual test can't pass in CI. Font rendering differs by OS, so it needs a Linux baseline made in a pinned image. |
| F10 | **The visual wait polls every 500 ms** until the page height stops changing, then takes the screenshot. | `visual/support/screenshot.ts:13-16` | Slow, and it doesn't wait for fonts or images, so screenshots can still differ between runs. |
| F11 | **The latest local failure is a theme assertion** (`data-theme` expected `dark`, got `light`) in `editor-workspace.spec.ts`. | `test-results/…profile-menu-available-*/error-context.md` | Likely the same cause as F1 (theme or preference state left by another test with the same owner). Confirm once Phase 1 is in. |

What I didn't measure: how long each test takes. Phase 0 records that before anything changes, so we can show the improvement with numbers.

## Target

- Flakiness: `--repeat-each=3` passes with 0 flaky tests on the PR suite.
- CI time: under 8 min for the PR suite, measured from the "Run Studio journeys" step. This is an estimate based on 4 workers × 2 shards and about 40% fewer test runs. Phase 0 will confirm it.
- Visual: runs on Linux in a pinned Docker image, with baselines that are checked in and only updated on purpose.

## Phase 0: Baseline (do this first)

- [ ] Add a `json` reporter (`outputFile: test-results/results.json`) next to `list`/`html`.
- [ ] Run once locally and once in CI (`workflow_dispatch`), unchanged. Record total time, the 10 slowest tests, and failures in this file.
- [ ] Run `--repeat-each=3 --workers=1` and list which tests fail the 2nd or 3rd time. These are the tests affected by F1/F2.

## Phase 1: Isolate test data (fixes flakiness, and is needed before more workers)

Goal: every test, and every retry, gets its own fresh owner. No test changes data another test reads.

- [ ] **Seed endpoint in the fixture server.** `POST /__test/seed` with `{ template: "publication" | "starter" | "ai" | … }` copies the named template owner (`structuredClone`), gives it a new `id`/`owner_id` (`randomUUID()`) and a unique `username` (`<template>-<short id>`), stores it, and returns `{ ownerId, profileId, username, email }`. Keep the current hard-coded owners as **read-only templates**.
- [ ] **Look up owners by ID.** Replace the arrays that `fixtureOwner()` searches (`fixture-server.mjs:580+`) with a `Map<ownerId, entry>`. Keep `publications`, `schedules`, `passwords`, … keyed by profile ID, which they already are, so seeded owners are separate automatically.
- [ ] **`DELETE /__test/owners/:id`** removes the owner and everything keyed to it. Remove the `/__test/reset/{desktop,mobile}` special case once nothing calls it.
- [ ] **A shared Playwright fixture**, `uitests/e2e/support/test.ts`:

  ```ts
  export const test = base.extend<{ seedOwner: (template: Template) => Promise<SeededOwner> }>({
    seedOwner: async ({ context, request }, use) => {
      const created: string[] = [];
      await use(async (template) => {
        const owner = await (await request.post("http://127.0.0.1:3101/__test/seed", { data: { template } })).json();
        created.push(owner.ownerId);
        await context.addCookies([authCookie(owner)]); // the one place that builds the fake JWT
        return owner;
      });
      for (const id of created) await request.delete(`http://127.0.0.1:3101/__test/owners/${id}`);
    },
  });
  ```

  The fixture is test-scoped, so a retry runs it again and gets a fresh owner. That fixes F1's retry loop.
- [ ] **Update specs** one folder at a time (`studio/`, `calendar/`, then `edit/`, `portfolio/`, `home/`). Replace the copied cookie code and the `index = mobile ? 1 : 0` IDs with `const owner = await seedOwner("publication")`. Read-only public-page specs can keep the shared public examples.
- [ ] **Data that isn't per owner** (template libraries, examples): make it read-only, or key it by owner. Check every `.set(` in `fixture-server.mjs` that isn't keyed by owner.
- [ ] **Break up `fixture-server.mjs`** (1,024 lines) into `uitests/e2e/fixture-server/{index,owners,auth,rest,rpc,maintenance}.mjs` while making the changes above. Do this as its own commit so the change is easy to review.
- [ ] Gate: `pnpm --filter my-dev-studio exec playwright test --project desktop-chromium --repeat-each=3 --workers=4` passes with no flaky tests.

## Phase 2: Speed

- [ ] **Workers:** set `workers: env.CI ? 4 : "50%"` after the Phase 1 gate passes (GitHub `ubuntu-latest` has 4 vCPUs). Run 3 times in CI. If the Next server becomes the bottleneck, try 3.
- [ ] **Mobile only where layout matters.** Tag responsive journeys with `{ tag: "@responsive" }` (drawer, editor panel layout, preview, controls, navigation). Set `grep: /@responsive/` on `mobile-chromium`. Review the tag list with the product owner, because it reduces coverage on purpose. Expected effect: about 30–40% fewer test runs.
- [ ] **Shorter journeys.** For the 10 slowest tests from Phase 0, seed the state the test needs (for example "already published", "has 3 revisions") through `seedOwner` options instead of clicking through the UI first. Split journeys that check unrelated things into separate tests so they run in parallel.
- [ ] **Artifacts:** `screenshot: "only-on-failure"`, `video: "retain-on-failure"`, `trace: "retain-on-first-failure"`.
- [ ] **Drop the 3102 server.** Cover the no-Supabase case another way: (a) give the fixture server a flag that makes it act as "backend not configured", or (b) move those two specs to a separate project with its own config that runs only in CI. I recommend (b), because it is the smallest change and keeps the real env-var behaviour under test.
- [ ] **Local runs:** `reuseExistingServer: !env.CI` for both servers, so repeat runs skip the 10–60 s startup. Document `pnpm --filter my-dev-studio exec next build` + `test:e2e` in `docs/testing.md`.
- [ ] **CI layout** (`e2e.yml` and the e2e job in `ci.yml`):
  - A `build` job runs `pnpm build:studio` once and uploads `apps/my-dev-studio/.next` (without `.next/cache`) as an artifact. Cache `.next/cache` by lockfile + source hash.
  - A `test` matrix with `shard: [1/2, 2/2]` downloads the build and runs `playwright test --shard=${{ matrix.shard }} --reporter=blob`.
  - A `report` job runs `playwright merge-reports --reporter=html,github` on the blob reports.
  - Cache `~/.cache/ms-playwright` by Playwright version, and use `playwright install chromium` (`--with-deps` only on a cache miss), or run the jobs in the `mcr.microsoft.com/playwright:v1.65.1-noble` container (see Phase 3).
- [ ] **Retries:** keep `retries: env.CI ? 1 : 0`, and add `failOnFlakyTests: !!env.CI` once Phase 1 is in, so new flaky tests show up instead of being retried quietly. Check that this option exists in 1.65 before using it.

## Phase 3: Visual tests

- [ ] **Pinned Linux renderer.** Run `test:ui` only in `mcr.microsoft.com/playwright:v1.65.1-noble`, both in CI and locally (`docker run … pnpm --filter my-dev-studio test:ui`). Add `pnpm test:ui:docker` and `test:ui:update` scripts.
- [ ] **One baseline per OS.** Set `snapshotPathTemplate: "{testDir}/__screenshots__/{testFilePath}/{arg}{ext}"` on `visual-chromium` only, so the path doesn't include the platform, and the Docker image is the one renderer. Generate the Linux baselines and delete `*-darwin.png`.
- [ ] **Better wait before the screenshot** in `screenshot.ts`: wait for `document.fonts.ready` and for every `img` to be `complete`, then do one height check (`intervals: [100]`), instead of polling every 500 ms.
- [ ] **Hide content that changes between runs** with `mask` and `stylePath` (dates, avatars, animated hero backgrounds). Use `page.clock.setFixedTime` for anything that shows dates.
- [ ] Keep visual tests in their own job. They don't block e2e, and they get the diff report as an artifact.
- [ ] Gate: `test:ui` passes 3 runs in a row in Docker.

## Phase 4: Keep it stable

- [ ] Add an ESLint/Biome rule or a review checklist: no `context.addCookies` with `sb-127-auth-token` outside `support/test.ts`, and no hard-coded fixture owner UUIDs in specs.
- [ ] `docs/testing.md`: how to add a fixture template, use `seedOwner`, tag `@responsive`, and update visual baselines.
- [ ] Once a week (cron): `--repeat-each=3` on the full suite to find new flaky tests.

## Order and checkpoints

1. Phase 0 (numbers to compare against).
2. Phase 1. Merge it on its own. The suite still uses 1 worker, but should stop failing.
3. Phase 2 workers + artifacts + mobile tags (the biggest time savings).
4. Phase 2 CI sharding/caching.
5. Phase 3 visual.
6. Phase 4.

Check every step with the repo's own commands (`pnpm test:e2e:studio`, `pnpm --filter my-dev-studio test:ui`) and record the time before and after here.

## Open decisions

- Which journeys get `@responsive` (this reduces mobile coverage on purpose).
- How to handle the 3102 no-backend specs: (a) a fixture flag or (b) a separate project (recommended: b).
- Whether e2e should block PRs in `ci.yml` after Phase 2, or stay manually triggered (`workflow_dispatch`) as now.
