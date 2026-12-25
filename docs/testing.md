# Testing and verification

## When to read

Use this guide to choose a check, run one suite or interpret CI. Run commands at the repository root with the toolchain in [package.json](../package.json). See the [Vitest projects](../vitest.config.mts), [Storybook browser tests](../vitest.storybook.config.mts) and [Playwright configuration](../apps/devstudio/playwright.config.ts) for exact settings.

## Manual feature catalog

Read the [shared prerequisites](testing/manual-testing.md#before-you-start) and [extract the relevant checklist](README.md#current-studio-workflows). Every feature PR updates its checklist and contents entry using the [template](testing/manual-testing.md#template). Record actual manual evidence separately from automated results. A private save and a confirmed publication require separate checks. [PR requirements](../AGENTS.md#required-manual-feature-documentation)

## Standard checks

Install with `pnpm install --frozen-lockfile`. Choose the command for the change.

| Command                 | Scope                                                |
| ----------------------- | ---------------------------------------------------- |
| `pnpm verify:changeset` | Check release notes for changed public packages      |
| `pnpm check`            | Read-only checks on staged files before commit       |
| `pnpm check:health`     | Maintenance report for configured checks             |
| `pnpm verify`           | Repo and security checks, affected types, fast tests |
| `pnpm test`             | Cached workspace unit suites via Turbo               |
| `pnpm test:all`         | Unit projects, then Storybook browser tests          |
| `pnpm test:coverage`    | V8 coverage of the configured source subset          |
| `pnpm build`            | Production workspace build                           |

Before committing, use `pnpm check`. Turbo runs applicable staged Biome and Markdown checks alongside Gitleaks and checks for affected skills, catalogs and agent instructions. Partial commits use the staged versions. An empty index diff prints `Nothing staged`. Use `pnpm verify` to check the whole working tree before staging.

The Git hook runs `pnpm precommit`. After `pnpm lint:staged` applies fixes, `pnpm check:precommit` runs Gitleaks and checks affected skills, catalogs and agent instructions in parallel. It skips the two linters and never regenerates files. If a catalog or the agent guide is out of date, run `pnpm generate:catalogs` or `pnpm generate:agents-md` and stage the result. See [how to change the hooks](../CONTRIBUTING.md#verify-before-opening-a-pr).

`pnpm verify` starts with the repository checks, the dependency audit and the staged secret scan in parallel. The repository checks cover lint, boundaries, skills, catalogs, `DESIGN.md` values and documentation. It runs the root TypeScript check before workspace typechecks.

- `pnpm verify` runs `typecheck:affected` and `verify:tests` together. `verify:tests` is `pnpm test:fast`, which runs every unit test except the devtools suite. If you changed devtools or root config such as `turbo.json`, `.github` or the root `package.json`, also run `pnpm test:cli`.
- `pnpm test:affected:workspaces` runs the whole suite of each affected workspace through Turbo and reuses cached results for unchanged ones. A test that reads a file outside its workspace must list that file as a `test` input in the workspace's `turbo.json`, or Turbo reuses the old result.
- While working, run only what you touched. `pnpm test:fast` runs every unit test except the slow devtools CLI suite, which CI still covers. `pnpm test:changed` covers uncommitted changes and `pnpm test:affected` covers changes since `origin/main`; both pick the tests that import a changed file. `pnpm exec vitest related <file> --run` does the same for files you name. They miss tests that read a file from disk and dependency upgrades, and only a changed Vite or Vitest config reruns everything.
- CI runs all typechecks, tests and builds on ready PRs. Use `test:apps`, `test:packages` or `test:public` for one group, and `pnpm test:watch` for watch mode in every package (`--filter` narrows it).

Use `pnpm check --list`, `pnpm check:precommit --list`, `pnpm verify --list` and `pnpm check:health --list` to inspect the [Turbo groups](../turbo.json) without executing them. For periodic maintenance, `pnpm check:health` runs the configured checks with `--continue=always`. The [health report](../README.md#repository-health) distinguishes advisory findings from incomplete collection. A collection or report-writing failure returns a nonzero exit code.

Parallel checks and builds use Turbo's interactive task view in a terminal and stream logs in non-interactive CI runs. To stream logs locally, run `TURBO_UI=0 pnpm verify`.

`check`, `check:precommit`, `precommit` and `verify` require Gitleaks on PATH for the staged secret scan. CI scans commit history separately. Generate catalogs explicitly before checking them when their inputs change. For affected runs, inspect the selected tasks and run `pnpm test` and `pnpm typecheck` if local or new files are omitted. Use the [browser testing prerequisites](#browser-environment) for the Studio fixtures.

See [focused runs](#focused-runs) for fixture-backed browser tests.

## Parallel CI jobs

On ready PRs, pushes to main and manual dispatch, [CI](../.github/workflows/ci.yml) runs unit tests alongside `pnpm build:verify`. Turbo builds production and Storybook together so shared packages build once. **Verify requires unit tests and both builds.** Code quality reports separately, and on ready PRs it fails on any duplicate block that is not already on `main`. CI also scans commit history for secrets on ready PRs and manual runs. Draft PRs run lint, typechecks and unit tests.

The [PR health workflow](../.github/workflows/pr-health.yml) runs `pnpm check:health --pr` and `pnpm check:health --audit --pr`. The audit owns duplication, dependency and convention checks. CI also fails on convention errors. CI already covers package lint, Markdown formatting and translation tests. Append `--list` to preview either selection. Omit `--pr` for the full local commands.

The workflow adds both sections to the run summary and updates one PR comment linked to the checked commit. Fork and Dependabot PRs get the summary only. Findings, missing results and comment failures do not block the PR. A clean runner has no Studio build, so the bundle check reports a skip.

The [Studio browser workflow](../.github/workflows/e2e.yml) is switched off in CI by `if: false` on the `browser-studio` job. Run it by manual dispatch, or run the affected journeys locally. A dispatched run splits the journeys across four workers and uploads browser reports. The shared Studio build travels in a tar archive so native dependencies such as Sharp keep their pnpm links. The [weekly workflow](../.github/workflows/weekly.yml) adds scheduled checks including coverage. These workflows skip private repositories. See [deployments](deployments.md) for the main-branch release conditions.

## Colocated unit tests

Pair each source file with a sibling test of the same base name, such as `route.ts` and `route.test.ts`; component stories use `.stories.tsx`. Put hooks and cases inside the file’s `describe` suite. Keep component helpers at module scope. Shared setup and mocks live in [/public-packages/devtools/testing](/public-packages/devtools/testing).

## Choose meaningful tests

| Change | Useful verification |
| --- | --- |
| Profile types and validation | Valid/invalid input, earlier missing fields, save/import round trips |
| Ownership and publication | Anonymous, owner, other user and administrator; private reads and denied writes |
| Managed transfer | Revision conflicts, existing recipient content, access after transfer |
| Sections and editor | Render defaults, serialized settings, keyboard interaction and reload persistence |
| PDF generation | Correct profile, visibility, language/settings, generated content |
| AI integrations | Missing configuration, limits, provider failures, no sensitive output |
| Documentation | Relative links, executable commands, current source claims and setup status |

Use existing fixtures and test helpers. Add regression coverage for behavior changes, not tests that merely repeat implementation details. Never weaken checks or assertions to hide a failure.

## Focused runs

Run one unit file or use `pnpm test:watch` during development:

```sh
pnpm exec vitest run --project mystudio "apps/devstudio/src/app/(platform)/page.test.tsx"
```

For Studio browser tests, build the fixture app after application changes and install Chromium once:

```sh
pnpm --filter devstudio build:e2e
pnpm exec playwright install chromium
pnpm --filter devstudio exec playwright test uitests/e2e/home --project=desktop-chromium
```

Use `pnpm --filter devstudio test:e2e` for all desktop and mobile journeys or `pnpm --filter devstudio test:ui` for visual snapshots.

## Test performance rules

- Benchmark the same command, machine and pass/fail set before and after each change. Record wall time, CPU and the Vitest phase split. Repeat runs and compare against an isolated baseline so edits stay intact. Count actual setup calls before sharing expensive fixtures.
- Run `pnpm test --force --summarize` to benchmark without Turbo cache hits. Turbo can run five workspaces at once. Each Vitest project allows four workers locally and two in CI. Take `maxWorkers` from the [shared test options](/public-packages/devtools/testing/shared.ts) in every config. Vitest refuses to start a root run when projects differ.
- UI uses `vmThreads` for component tests (`.test.tsx`). Each file gets a fresh VM context while workers reuse the DOM setup. Node tests (`.test.ts`) use `forks` because Tailwind needs native module hooks. Run `pnpm exec vitest run --project @mystudio/ui` to cover both groups.
- Use `defineNodeConfig` or `defineReactConfig` from `public-packages/devtools/testing/` for packages that share the test setup. Register packages in the root project list. Resolve migrations and fixtures from `import.meta.url` and load DOM matchers only when `window` exists.
- Test a devtools CLI with [`runCli`](/public-packages/devtools/testing/support/run-cli.ts), which runs its entry file inside the test worker. Keep one `spawnSync` test per CLI, and use a real process when a test depends on the environment, stdin or child processes. Spawned processes share a Node compile cache set in the devtools Vitest config.
- Pass each Vitest file as a separate argument. If zsh’s lazy Node loader fails, use `pnpm exec node`. Report interrupted runs as inconclusive and record the actual failing tests for the comparison.
- The PGlite migration suite was removed in December 2026. Browser fixtures and unit tests cannot establish deployed RLS behavior. Reintroducing database tests requires an owner.

## Browser environment

Keep ports **3100** (fixture-built Studio) and **3101** (in-memory fixture transport) free. Use the configured localhost origins and synthetic accounts. [Playwright server setup](../apps/devstudio/playwright.config.ts)

Group Studio browser tests by page under [uitests/e2e](../apps/devstudio/uitests/e2e). A journey that starts in the editor stays in `edit/` even when it verifies the public page. For UI changes check mobile overflow, focus order, labels, empty/error states and reduced motion.

## Browser coverage and fixture contract

Each test has a fresh browser context. The local transport returns checked-in public content and synthetic accounts through the application's normal repository paths. Unknown usernames return no row; public fixture records reject writes, and isolated synthetic accounts edit only their own in-memory starter records. Synthetic sessions are accepted by the fixture only.

Coverage includes homepage navigation and metadata, keyboard preview tabs, themes, layout/language combinations, CV downloads, owner editing and save/reload behavior, private and unknown profiles, managed publication/transfer, custom sections/media/templates, SEO and sitemap exclusions. CV extraction scenarios use a fictional intercepted provider response, not paid requests.

Use localhost consistently as configured because origin checks depend on the application origin. Do not redirect fixture traffic to a real database. Mobile Chromium emulation is not a real iPhone test.

The [manual checklists](testing/manual-testing.md#contents) hold step-by-step actions and expected results for each feature, including [onboarding](testing/manual-testing.md#onboarding), [recovery](testing/manual-testing.md#draft-recovery), [AI review](testing/manual-testing.md#ai-review), [built-in sections](testing/manual-testing.md#built-in-sections) and [custom sections](testing/manual-testing.md#custom-sections). Dated records are in [evidence](evidence/README.md). New PRs use the [repository PR template](../.github/pull_request_template.md) to record each change, its test steps and actual results.

## Critical journey regression map

All browser paths below run in both desktop Chromium and Pixel 7 emulation with isolated synthetic owners.

| Journey | Browser suite under `uitests/e2e/` | Required outcomes |
| --- | --- | --- |
| Choose layout, edit, publish, download CV | `edit/portfolio-types.spec.ts` | Save/reload, locale/layout selection, private before publishing, public afterward |
| Import and review CV | `edit/cv-import.spec.ts` | Consent, review, excluded fields, explicit apply/save, anonymous denial, published PDF |
| Google import | `edit/google-import.spec.ts` | Selected permissions, review, draft preservation; fictional provider response |
| AI editing | `edit/ai-editor.spec.ts`, `edit/ai-foundation.spec.ts` | Proposals do not autosave; denied access and undo |
| Draft history and completion | `edit/editor-guidance.spec.ts` | Checklist updates, undo/redo, explicit save and reload |
| Responsive private preview | `edit/responsive-preview.spec.ts` | Exact viewport widths, no internal overflow, live layout changes, keyboard reorder, no autosave, private content excluded, anonymous denial |
| Premium features | `studio/billing/billing.spec.ts` | Usage/status rendering and denied or unavailable configuration; no live payment |
| Managed portfolios | `studio/portfolios/managed-portfolios.spec.ts` | Explicit publication, transfer and ownership boundaries |
| Unknown/private pages | `portfolio/missing.spec.ts`, `portfolio/seo.spec.ts` | No fallback profile or private metadata leakage |

Route/service unit tests separately verify invalid input, stale revisions, quotas and provider failures. Browser provider responses are fixtures; green results do not validate live OAuth, billing, email delivery or database policies.

The editor's **Preview your draft** uses the real portfolio renderers in a sandboxed iframe at 375, 768 or 1280 pixels. Wider canvases scroll inside the editor. It excludes hidden sections and private projects, never saves or publishes, and disables external links, downloads, forms and appearance controls. Embedded scripts are intentionally unavailable; this is a layout preview, not a second running application. Closing the preview releases its document; opening it restores the current draft. Font/style assets come from the app itself and no draft is included in an iframe URL or document string.

## Diagnose failures

Reproduce with frozen dependencies and the same runtime. Isolate the failing check. For browser startup errors, confirm the [ports](#browser-environment) are free and rebuild the fixture app. Inspect local `test-results/` and Playwright reports or download the [workflow artifacts](../.github/workflows/e2e.yml). Rerun the affected check and record unrelated failures separately. Use synthetic data in traces and screenshots. Keep generated reports out of Git.

## Report results precisely

Distinguish local checks, GitHub `Verify`, deployed smoke checks and external-service validation. State commands run, outcomes and blockers. A documentation-only change may be reviewed structurally without executing the app, but say so explicitly. Production deployment runs only in the separate main-branch job after verification.

## UI visual tests

The [UI visual tests workflow](../.github/workflows/chromatic-ui.yml) sends screenshots of the `public-packages/ui` stories to Chromatic when UI components, the theme or the Storybook setup change, and only for the affected stories (CSS changes capture all of them). Only one story per component is captured: `Default`, or the first one when there is none. Changes on `main` become the baseline; changes on other branches wait for review in Chromatic and do not fail the run. The run is skipped until the `CHROMATIC_PROJECT_TOKEN` repository secret exists.

To build the same Storybook locally: `pnpm --filter storybook-app build-storybook:ui`. A manual `npx chromatic` run from `apps/storybook-app` uses that script through `chromatic.config.json`, so `@mystudio/ui` stories are not sent. For `pnpm --filter storybook-app chromatic`, set `CHROMATIC_PROJECT_TOKEN` in your shell or in the git-ignored `apps/storybook-app/.env`; never put the token in a script.
