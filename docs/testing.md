# Testing and verification

## When to read

Read this before running the local gate, adding a unit or browser test, or deciding what a green CI run does and does not prove. Manual feature steps live in the [manual testing index](testing/manual/index.md).

Run commands from the repository root using the Node/pnpm versions in [package.json](../package.json). The source of truth is the scripts, [Vitest configuration](../vitest.config.mts), [Fitness app Playwright configuration](/apps/my-fitness-app/playwright.config.ts) and [Dev studio Playwright configuration](/apps/my-dev-studio/playwright.config.ts) [CI workflow](../.github/workflows/ci.yml).

## Manual feature catalog

Start with the [manual testing index](testing/manual/index.md): it contains a dedicated guide for each implemented feature, with prerequisites, numbered actions, clickable links, route paths, expected results and an actual-result/evidence column. Use the [guide template](testing/manual/template.md) for new features. Every feature PR must update its guide and index entry; see [the repository requirement](../AGENTS.md#required-manual-feature-documentation).

The older focused walkthroughs remain linked for deeper cases. For current save/publication behavior, follow the catalog: private saving and confirmed publication are separate actions. Manual runs start Not run; automated evidence does not mark a manual step complete.

## Standard checks

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

CI installs Chromium with `--with-deps` on Linux. For an app-only production
build, use `NODE_ENV=production pnpm --filter my-dev-studio build`; the CI build
job checks the full workspace independently from tests.

| Check                | What it establishes                                                               |
| -------------------- | --------------------------------------------------------------------------------- |
| `pnpm check`         | Biome checks, complexity limits and root/workspace types                          |
| `pnpm test`          | Studio Vitest project, then the `my-fitness-app` suite                            |
| `pnpm test:coverage` | V8 coverage for configured portfolio services, date utilities and chat formatting |
| `pnpm build`         | Workspace type/build tasks and production Next.js compilation                     |
| `pnpm test:e2e`      | Desktop Chromium and Pixel 7 emulation against production output                  |

Coverage is a selected source subset, not a whole-repository percentage. A green
suite does not certify live Google OAuth, real provider requests, production
database policies or real iPhone/Safari behavior.

## Parallel CI jobs

[CI / CD](../.github/workflows/ci.yml) runs these independent jobs on pull requests and main:

- **Code quality:** `pnpm check`, architecture, cycles and dependency audit. This job reports its own result independently of the deployment gate.
- **Unit tests:** Vitest `unit` project only, without database setup.
- **PGlite database tests:** Vitest `pglite` project with isolated in-process
  fixtures. No Supabase Docker setup is needed; these are not hosted Supabase/RLS
  verification.
- **Production monorepo build:** `pnpm build` with a bounded Next.js incremental build cache.
- **Storybook build:** `pnpm --filter storybook-app build-storybook`.
- **Studio and Fitness Playwright:** separate runners with fixture servers and
  Chromium, non-blocking per the existing browser-test policy. Studio builds
  before Playwright; Fitness's Playwright web server builds its app.

The **Verify** check requires unit, PGlite, production build, and Storybook jobs
to pass. Only verified, affected apps deploy from `main`.
The [standalone browser workflow](../.github/workflows/e2e.yml) is manual-only,
avoiding duplicate browser runs on main. The
[PR quality workflow](../.github/workflows/quality-pr.yml) runs the extra checks
that CI does not: format, catalogs, docs, duplicates, depcheck, unused code,
and a secret scan. The
[weekly health workflow](../.github/workflows/weekly.yml) repeats those health
checks with coverage and the Studio browser suite. Both skip private
repositories.

The repository retains its public-only, zero-spend GitHub Actions policy:
workflows skip on private repositories, jobs use standard Ubuntu runners, and
no Actions artifacts are uploaded. Browser jobs restore incremental caches but
do not save more copies. Browser failure details stay in Actions logs; local
Playwright reports remain available when run manually.

## Colocated unit tests

A unit test sits in the same folder as the source it covers and uses that file's base name.

| Source                     | Unit test                       | Story, when the component has one  |
| -------------------------- | ------------------------------- | ---------------------------------- |
| `admin-login.tsx`          | `admin-login.test.tsx`          | `admin-login.stories.tsx`          |
| `admin-profile-editor.tsx` | `admin-profile-editor.test.tsx` | `admin-profile-editor.stories.tsx` |
| `ai-assistant-editor.tsx`  | `ai-assistant-editor.test.tsx`  | `ai-assistant-editor.stories.tsx`  |
| `user-profile.ts`          | `user-profile.test.ts`          | —                                  |
| `route.ts`                 | `route.test.ts`                 | —                                  |

Do not add a new suite under a central `tests/ui` or `tests/unit` folder. `tools/test/support` stays for Vitest setup and shared mocks.

Every unit test file starts with `describe`. Setup hooks and `it` cases belong inside that suite. Component helpers used by the tests stay at module scope, outside `describe`.

```tsx
describe("AdminLogin", () => {
  afterEach(() => {
    cleanup();
  });

  it("offers Google sign in independently of the password form", () => {
    // ...
  });
});
```

## Choose meaningful tests

| Change                       | Useful verification                                                               |
| ---------------------------- | --------------------------------------------------------------------------------- |
| Profile types and validation | Valid/invalid input, earlier missing fields, save/import round trips              |
| Ownership and publication    | Anonymous, owner, other user and administrator; private reads and denied writes   |
| Managed transfer             | Revision conflicts, existing recipient content, access after transfer             |
| Sections and editor          | Render defaults, serialized settings, keyboard interaction and reload persistence |
| PDF generation               | Correct profile, visibility, language/settings, generated content                 |
| AI integrations              | Missing configuration, limits, provider failures, no sensitive output             |
| Documentation                | Relative links, executable commands, current source claims and setup status       |

Use existing fixtures and test helpers. Add regression coverage for behavior changes, not tests that merely repeat implementation details. Never weaken checks or assertions to hide a failure.

## Focused runs

```sh
pnpm exec vitest run --project unit apps/my-dev-studio/app/page.test.tsx
pnpm exec vitest run packages/lib/src/db/rls/managed-rls.test.ts
pnpm exec playwright test e2e/home --project=desktop-chromium
pnpm test:watch
pnpm test:e2e:ui
```

Rebuild before testing changed application code with Playwright. Targeted tests help diagnosis; run the appropriate broader checks before claiming the change is verified.

## Browser environment

Playwright specs live under `e2e/` in a folder for the page they cover: `home` (`/`), `portfolio` (`/[username]`), `edit` (`/[username]/edit`), `login`, `admin/billing`, `admin/portfolios`, and `examples` (`/p/examples`). A flow that edits and then checks the published profile stays in `edit`. `e2e/fixture-server.mjs` stays at the e2e root.

The Playwright configuration owns three servers and does not reuse existing ones:

| Port | Service                                              |
| ---- | ---------------------------------------------------- |
| 3100 | Production app with synthetic Supabase configuration |
| 3101 | Local fixture transport with in-memory test data     |
| 3102 | Production app without database configuration        |

Keep these ports free. Tests must not point at production accounts or databases. Fixture sessions exercise application behavior but do not validate real provider authentication. Migration/RLS tests provide separate policy coverage; live-environment verification remains a distinct step.

Check mobile overflow, focus order, labels, empty/error states and reduced motion when reviewing UI changes.

## Browser coverage and fixture contract

Each test has a fresh browser context. The local transport returns checked-in public content and synthetic accounts through the application's normal repository paths. Unknown usernames return no row; public fixture records reject writes, and isolated synthetic accounts edit only their own in-memory starter records. Synthetic sessions are accepted by the fixture only.

Coverage includes homepage navigation and metadata, keyboard preview tabs, themes, layout/language combinations, CV downloads, owner editing and save/reload behavior, private and unknown profiles, managed publication/transfer, custom sections/media/templates, SEO and sitemap exclusions. CV extraction scenarios use a fictional intercepted provider response, not paid requests.

Use localhost consistently as configured because origin checks depend on the application origin. Do not redirect fixture traffic to a real database. Mobile Chromium emulation is not a real iPhone test.

Step-by-step actions and expected results for onboarding, recovery, AI review and portfolio sections are in the [manual editor test guide](testing/manual-editor-checks.md). New PRs use the [repository PR template](../.github/pull_request_template.md) to record each change, its test steps and actual results.

## Critical journey regression map

All browser paths below run in both desktop Chromium and Pixel 7 emulation with isolated synthetic owners.

| Journey                                   | Browser suite under `e2e/`                             | Required outcomes                                                                                                                           |
| ----------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Choose layout, edit, publish, download CV | `edit/portfolio-types.spec.ts`                         | Save/reload, locale/layout selection, private before publishing, public afterward                                                           |
| Import and review CV                      | `edit/cv-import.spec.ts`                               | Consent, review, excluded fields, explicit apply/save, anonymous denial, published PDF                                                      |
| Google import                             | `edit/google-import.spec.ts`                           | Selected permissions, review, draft preservation; fictional provider response                                                               |
| AI editing                                | `edit/ai-editor.spec.ts`, `edit/ai-foundation.spec.ts` | Proposals do not autosave; denied access and undo                                                                                           |
| Draft history and completion              | `edit/editor-guidance.spec.ts`                         | Checklist updates, undo/redo, explicit save and reload                                                                                      |
| Responsive private preview                | `edit/responsive-preview.spec.ts`                      | Exact viewport widths, no internal overflow, live layout changes, keyboard reorder, no autosave, private content excluded, anonymous denial |
| Premium features                          | `admin/billing/billing.spec.ts`                        | Usage/status rendering and denied or unavailable configuration; no live payment                                                             |
| Managed portfolios                        | `admin/portfolios/managed-portfolios.spec.ts`          | Explicit publication, transfer and ownership boundaries                                                                                     |
| Unknown/private pages                     | `portfolio/missing.spec.ts`, `portfolio/seo.spec.ts`   | No fallback profile or private metadata leakage                                                                                             |

Route/service unit tests separately verify invalid input, stale revisions, quotas and provider failures. Browser provider responses are fixtures; green results do not validate live OAuth, billing, email delivery or database policies. Keep the main-only, non-blocking browser workflow unchanged.

The editor's **Preview your draft** uses the real portfolio renderers in a sandboxed iframe at 375, 768 or 1280 pixels. Wider canvases scroll inside the editor. It excludes hidden sections and private projects, never saves or publishes, and disables external links, downloads, forms and appearance controls. Embedded scripts are intentionally unavailable; this is a layout preview, not a second running application. Closing the preview releases its document; opening it restores the current draft. Font/style assets come from the app itself and no draft is included in an iframe URL or document string.

## Diagnose failures

1. Reproduce with the same runtime and frozen dependencies.
2. Identify whether the failure is static checking, test behavior, build output or a server startup problem.
3. Run the affected test in isolation. For browser failures, inspect `test-results/` and `pnpm test:e2e:report`.
4. Rebuild stale production output and confirm the required ports are available.
5. Fix the cause and rerun affected checks. Keep unrelated failures visible in the PR.

Traces and screenshots can contain page content; use synthetic data and do not commit generated reports. The separate [browser workflow](../.github/workflows/e2e.yml) runs only on pushes to `main`, the production branch. Its non-blocking job uploads the browser report and traces for seven days, including failed runs when the job is not cancelled. Browser tests do not run on pull requests or manual CI dispatches and are not a deployment dependency.

## Report results precisely

Distinguish local checks, GitHub `Verify`, deployed smoke checks and external-service validation. State commands run, outcomes and blockers. A documentation-only change may be reviewed structurally without executing the app, but say so explicitly. Production deployment runs only in the separate main-branch job after verification.
