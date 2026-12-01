# Working on MyDevStudio

`devhub-showcase` is a pnpm/Turborepo monorepo for MyDevStudio (portfolio and CV), Fitness OS, Storybook, and shared packages. These instructions apply repository-wide; app-specific `AGENTS.md` files add scoped rules. The root `CLAUDE.md` imports this file with `@AGENTS.md`, so keep one shared source of instructions. Read files before editing and preserve unrelated work.

## Confirm the checkout

When shell access exists, run `pwd`, `git rev-parse --show-toplevel`, and `git status --short` before changing files. Use the checkout or worktree explicitly selected by the user; never assume that similarly named folders (including `devhub-showcase` and `devhub-showcase-1`) are interchangeable. If only a remote GitHub checkout is accessible, say so and do not claim local edits or verification.

Preserve existing staged and unstaged work. Apply only the requested changes; do not copy whole files from another checkout without comparing them. Do not stage, commit, or publish changes unless requested. Report verification from the checkout where it actually ran.

## Apps and packages

Workspace members are `apps/*`, `packages/*`, and `tools/*`. The Next.js app package name is `my-dev-studio`. Shared packages use the `@shared/*` name. There is no `apps/web` package.

| Location                 | Name                    | Responsibility                                                                |
| ------------------------ | ----------------------- | ----------------------------------------------------------------------------- |
| `apps/my-dev-studio`     | `my-dev-studio`         | Next.js routes, API handlers, and feature data access                         |
| `apps/my-fitness-app`    | `my-fitness-app`        | Fitness OS app. Task rows share the Supabase project and Auth users           |
| `apps/storybook-app`     | `storybook-app`         | Storybook. Stories load from `packages/**/src` and `apps/my-dev-studio/views` |
| `packages/ui`            | `@shared/ui`            | Controls, sections, studio and portfolio surfaces, theme, and global CSS      |
| `packages/config`        | `@shared/config`        | Profile types, themes, section metadata, and page copy including the home FAQ |
| `packages/billing`       | `@shared/billing`       | Stripe billing adapters, entitlements and premium access                      |
| `packages/calendar`      | `@shared/calendar`      | Shared agenda/calendar controls and Google integration                        |
| `packages/env`           | `@shared/env`           | Shared T3/Zod environment schema and validation                               |
| `packages/lib`           | `@shared/lib`           | Shared services, repositories, schemas, database clients and Redis cache      |
| `packages/auth`          | `@shared/auth`          | Session helpers and Google sign-in                                            |
| `packages/notifications` | `@shared/notifications` | Web push delivery and notification helpers                                    |
| `packages/assistant`     | `@shared/assistant`     | Assistant/chat/companion, portfolio/studio compositions and CV rendering      |
| `packages/runtime`       | `@shared/runtime`       | Shared runtime helpers, including notifications                               |
| `packages/utils`         | `@shared/utils`         | Logging and other shared utilities                                            |
| `packages/trello`        | `@shared/trello`        | Trello board UI                                                               |

Read [Studio app instructions](apps/my-dev-studio/AGENTS.md) or [Fitness app instructions](apps/my-fitness-app/AGENTS.md) when editing that app; both extend this root file.

`apps/my-dev-studio` keeps routes, screens, and app bindings in separate folders. `app/` contains only `page`, `route`, `actions`, and other Next.js page variants. Studio-only screens live in `views/`. Calls that use or combine services, including API and server functions for this app, live in `services/<domain>`. Reusable UI belongs in `@shared/ui`, reusable services in `@shared/lib`, and generic helpers in `@shared/utils`. Placement details are in [docs/conventions.md](docs/conventions.md#where-code-goes). Package boundaries are in [docs/architecture.md](docs/architecture.md).

Import portable UI from `@shared/ui`. Pass fetching and navigation in from the app. Do not add a file that only re-exports a shared component. Do not move auth, database access, or route handlers into `packages/ui`.

## Services and utilities

`@shared/lib` owns service and repository implementations, organized by layer under `packages/lib/src`: `db/`, `repositories/`, `services/`, `types/`, and `schemas/`. Within `services/` and `repositories/`, group implementations and tests into domain folders instead of placing every file at the layer root. Keep shared database code under `db/`. See [packages/lib/CATALOG.md](packages/lib/CATALOG.md).

`@shared/lib` also owns profile/section validation, typed database clients and database/chat models. Generic helpers belong in `@shared/utils`; localized portfolio copy and formatting remain in `@shared/config`.

Do not add a file in one package that only re-exports another package’s implementation, especially through relative paths into a sibling folder (for example a feature module that only forwards another package’s implementation). That creates a hidden dependency, breaks package boundaries, and invites cyclic workspace deps. Import the owning package export instead (`@shared/lib/profile`, `@shared/lib/repositories/profile`, and so on). When code changes ownership, update package exports, dependencies and callers together; do not leave forwarding packages or compatibility shims.

### Package export paths

In each workspace package’s `package.json` `exports`, prefer shallow public entry points. Use at most **two** path segments after the package name:

- One segment: `@shared/lib/types`, `@shared/lib/profile`, `@shared/lib/fitness`
- Two segments: `@shared/lib/repositories/workspace`, `@shared/lib/db/client` (with `./db/*` mapping to files under `src/db/`)

Do **not** add deep export keys or tsconfig path aliases such as `@shared/lib/types/supabase/database.types` or `@shared/lib/fitness/task/service/task-service`. Expose implementations through shallow layer entry points (`./services/task`, `./repositories/profile`) or a package barrel (`./types`, `./schemas`, `./fitness`). Import `Database`, `Json`, and row types from `@shared/lib/types`, not from generated file paths.

## Reuse shared UI

Always build interface from `packages/ui`. Check [packages/ui/CATALOG.md](packages/ui/CATALOG.md) before writing markup. Primitive controls, layout, theme tokens and global CSS live there. Assistant/chat/companion, studio and portfolio compositions live in `packages/assistant`, including sections, examples and CV rendering. Import feature surfaces from their declared `@shared/assistant/*` entry points. Import a control as `@shared/ui/{folder}`.

Build screens from `@shared/ui` controls. A screen used only by MyDevStudio lives in `apps/my-dev-studio/views`. Homepage blocks live in `packages/ui/src/sections/home-section`, import as `@shared/ui/home-section`, and compose the shared controls. The Studio homepage screen is `apps/my-dev-studio/views/home/HomePage.tsx`.

If the catalog has no component that fits, add it in `packages/ui`. All workspace `CATALOG.md` files are generated. Edit the package's `catalog.template.md` for authored guidance, or `package.json`/source exports for the generated reference, then run `pnpm generate:catalogs`. UI registry sections still use `packages/ui/src/registry/components.json`. Do not hand-edit generated catalogs; verify with `pnpm check:catalogs`. Use `--package @shared/ui` to select one package.

## Keep feature descriptions current

- Use [the feature inventory](docs/features.md) to verify what the homepage and README advertise. Describe configuration requirements for AI, scheduled discovery, browser push, LinkedIn email forwarding and Stripe test checkout.
- Homepage routing and metadata live under `apps/my-dev-studio/app`. The homepage FAQ uses `packages/config/src/copy/site-copy/faq.ts`. Keep it aligned with the visible feature cards and product documentation.
- Portfolio setup and the companion are shared Studio compositions. Studio account preferences use `/api/account-preferences` and are separate from saved portfolio appearance.
- Job Hunter UI lives in `packages/assistant/src/portfolio/components/jobs`. The app owns `/studio/jobs`, `/api/jobs` and the inbound email and scheduled worker routes. Shared listing and email parsing code lives in `packages/lib/src/services/jobs`. See the [Job Hunter guide](docs/testing/manual/job-hunter.md) and [LinkedIn alert guide](docs/testing/manual/linkedin-job-alerts.md).

## State and removed directories

For placement, follow [docs/conventions.md](docs/conventions.md#where-code-goes) and the app-specific instructions above. Views receive data or request functions from routes or `services/`. Cache server-confirmed display fields with `useUserStorageSync` from `@shared/runtime/user`. Do not recreate removed home, reviews, portfolio, platform, or chat feature folders.

## AI lookup guide — find relevant references

Use the read-only lookup CLI before opening large catalogs, skills, docs or design references. Run from the repository root with Node from `.nvmrc` and pnpm from `package.json`:

```sh
pnpm --silent lookup catalog "button" --package @shared/ui --limit 2
pnpm --silent lookup symbol Button --package @shared/ui
pnpm --silent lookup skills "workspace" --limit 2
pnpm --silent lookup docs "revision conflicts" --limit 2
pnpm --silent lookup design "spacing" --limit 1
```

Queries use lexical AND matching: use a few specific keywords. Follow `hasMore` with `--cursor`, or retrieve a result/locator with `lookup section '<id>' --max-tokens 4000`. A budget failure is not evidence that a reference is absent. Always read mandatory instructions and the relevant source contracts; catalog excerpts are discovery context. Use `--max-tokens` to bound the final output and `--package` to narrow catalog ownership. Catalog rows do not prove that an import works; verify declared symbols and source contracts. Catalogs are generated from [tools/cli/catalog/templates/package.md.hbs](tools/cli/catalog/templates/package.md.hbs). See the [AI quick start](.agents/README.md) and [full CLI usage](tools/cli/README.md#token-bounded-repository-lookup).

## Skills and repository checks

Canonical skills live in `.agents/skills`. Use [the repository skills guide](.agents/README.md) for authoring and discovery, `pnpm check:skills` for validation, and `pnpm cli:skills symlink --dry-run` to inspect optional editor links. An evidence marker is not proof that a test passed.

### Repository authoring skills

Use these repo-native skills when creating AI artifacts: [create-plan](.agents/skills/create-plan/SKILL.md) for plans under `.agents/plans` with verifiable task checkoffs; [create-skill](.agents/skills/create-skill/SKILL.md) for skills in `.agents/skills`; and [create-subagent](.agents/skills/create-subagent/SKILL.md) for scoped Claude Code subagents in `.claude/agents`. Subagents are **not** stored under `.agents/plans`. The create-plan helper records completion evidence but cannot independently prove a test passed. Do not check off a task without actual verification.

### Process skills

Read the matching process skill before its work. For audits and maintenance of `AGENTS.md` / `CLAUDE.md`, use [claude-md-improver](.agents/skills/claude-md-improver/SKILL.md). These repository procedures do not invoke upstream Superpowers.

- [Using repository skills](.agents/skills/using-superpowers/SKILL.md) at the start of repository work, before choosing another skill.
- [Brainstorming](.agents/skills/brainstorming/SKILL.md) when a feature or behavior change is still open.
- [Test-driven development](.agents/skills/test-driven-development/SKILL.md) before production code for a behavior change.
- [Verification before completion](.agents/skills/verification-before-completion/SKILL.md) before claiming that work is complete, fixed, or passing.
- [Repository lookup](.agents/skills/repository-lookup/SKILL.md) before opening a large catalog, doc, skill reference, or design note.

### Skill map by area

| Work area                                                | Start here                                                                                                                                  |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Workspace, CI, packages without a dedicated skill        | [Development](.agents/skills/mydevstudio-development/SKILL.md)                                                                              |
| Publication, privacy, billing, and ownership             | [Product rules](.agents/skills/mydevstudio-business/SKILL.md)                                                                               |
| Shared UI, cards, themes, and CSS                        | [UI package](.agents/skills/developing-ui-package/SKILL.md) and [Card variant guide](DESIGN.md#card)                                        |
| Portfolio renderers, settings, and previews              | [Portfolio sections](.agents/skills/mydevstudio-sections/SKILL.md)                                                                          |
| MyDevStudio routes, screens, and services                | [Studio app](.agents/skills/developing-my-dev-studio-app/SKILL.md) and [app instructions](apps/my-dev-studio/AGENTS.md)                     |
| Fitness OS                                               | [Fitness app instructions](apps/my-fitness-app/AGENTS.md) and [Development](.agents/skills/mydevstudio-development/SKILL.md)                |
| Stories, fixtures, and previews                          | [Storybook](.agents/skills/developing-storybook-app/SKILL.md)                                                                               |
| Profile documents, theme definitions, and localized copy | [Config package](.agents/skills/developing-config-package/SKILL.md)                                                                         |
| Data access, schemas, and server logic                   | [Lib package](.agents/skills/developing-lib-package/SKILL.md)                                                                               |
| Authentication and sessions                              | [Auth package](.agents/skills/developing-auth-package/SKILL.md)                                                                             |
| Chat, companions, and the portfolio editor               | [Assistant package](.agents/skills/developing-assistant-package/SKILL.md)                                                                   |
| CV formatting and PDF generation                         | [CV rendering](.agents/skills/developing-cv-package/SKILL.md)                                                                               |
| Browser hooks, stores, and shared helpers                | [Runtime package](.agents/skills/developing-runtime-package/SKILL.md) and [Utils package](.agents/skills/developing-utils-package/SKILL.md) |
| Trello integration                                       | [Trello package](.agents/skills/developing-trello-package/SKILL.md)                                                                         |

Use these current paths when a skill refers to an older layout:

- `@shared/ui/sections` owns section renderers and section editors. The assistant package owns portfolio editor composition, chat, companions, and PDF generation.
- MyDevStudio routes use `app/`, app screens use `views/`, and app service bindings use `services/`.
- MyDevStudio `dev` and `build` use the Next.js Turbopack default. Run the workspace scripts so the app selects its configured port and bundler.

## Dev environment

Use `.nvmrc` for Node (currently `v24.15.0`) and the root `package.json` `packageManager` for pnpm (currently `12.21.0`; Node engine `>=24.15.0 <25`). Workflow files under `.github/workflows` still pin pnpm `12.21.0`. Check active versions before running commands. Install with `pnpm install --frozen-lockfile`. External dependencies use `catalog:`; internal packages use `workspace:*`. Change catalog versions, package manifests and the lockfile together.

- Studio dev server: `pnpm --filter my-dev-studio dev` (port 3001)
- Fitness dev server: `pnpm --filter my-fitness-app dev` (port 3002)
- Targeted builds: `pnpm build:studio` and `pnpm build:fitness`
- One package: `pnpm --filter <package-name> <script>`
- Storybook: `pnpm --filter storybook-app storybook`
- Clear the Storybook optimizer cache: `pnpm --filter storybook-app storybook:clean`
- Stop Storybook: `pnpm --filter storybook-app storybook:kill`
- Workspace check: `node .agents/skills/mydevstudio-development/scripts/check-workspace.mjs`

Lint and format with Biome. Do not add ESLint. Do not relax Biome or TypeScript rules to get a green check. Do not hand-edit generated Next.js files.

Use [features](docs/features.md), [architecture](docs/architecture.md), [conventions](docs/conventions.md), [testing](docs/testing.md), and [DESIGN.md](DESIGN.md). Before changing a public export, read the owning `packages/<package>/CATALOG.md`; CV rendering and assistant work both use [the assistant catalog](packages/assistant/CATALOG.md). Catalogs are generated, not hand-edited.

## Environment configuration

Each app owns a T3/Zod module: `apps/my-dev-studio/env.ts` and `apps/my-fitness-app/env.ts`. Import the matching module in app runtime code instead of reading `process.env` directly. Use relative imports unless the app's TypeScript configuration explicitly supports the alias.

Add settings to the appropriate `server` or `client` schema and the app's `.env.example` together. Public settings also need explicit `process.env.NEXT_PUBLIC_*` entries in `experimental__runtimeEnv` so Next.js can bundle them. Only intentionally public values belong in `client`; credentials stay in `server`.

Copy examples into each app's `.env.local` for local credentials. Never overwrite existing local env files or copy real credentials into examples, logs, or documentation. Next.js loads env files; standalone scripts must load their environment explicitly.

Optional integrations remain optional. Empty strings normalize to `undefined`; flags and numeric limits remain strings. Preserve feature availability checks and existing fallback values. Validation occurs when the module is imported; do not claim explicit build-time validation unless it is wired into the build configuration.

Shared packages must not import either app's env module. Existing package-level env access and standalone tooling have separate lifecycles; migrate them deliberately through package-owned schemas or injected configuration. Tests that vary configuration should mock the app env boundary; keep schema validation tests against the real module. See [environment module verification](docs/testing/manual/environment-modules.md).

## Storybook deployment

Use `pnpm --filter storybook-app build-storybook`; the static output is `apps/storybook-app/storybook-static`. The separate [Pages workflow](.github/workflows/deploy-storybook.yml) builds and deploys on matching pushes to `main` or a manual run from `main`. Pages must use GitHub Actions as its publishing source. Keep deployed stories based on fictional fixtures; do not include production credentials or private data. When changing asset paths, verify both the Storybook manager and iframe under the repository subpath.

## Data and security

Keep authorization on the server. A client-supplied id, username, or profile field is not authority. Keep each owner's records isolated. A missing or private profile must not fall back to someone else's content. Respect revision conflicts.

Update types, validators, save and import boundaries, and rendering together when a persisted field changes. Keep compatibility for documents that omit the field.

Do not publish profiles, transfer ownership, assign roles, run production migrations, or change production data as a side effect of code work. Do not commit credentials or private exports. Do not log CV content, prompts, tokens, or raw request bodies. See [SECURITY.md](SECURITY.md).

## Testing

CI is [`.github/workflows/ci.yml`](.github/workflows/ci.yml): required code, unit/PGlite, Storybook and production build checks feed the named `Verify` gate before affected Studio/Fitness deployments. Pull requests also run [`.github/workflows/quality-pr.yml`](.github/workflows/quality-pr.yml) (lint, format, catalogs, exports, docs, skills, architecture, unit tests, and audit). Inspect the workflow for the current job split and browser blocking policy; the standalone [browser workflow](.github/workflows/e2e.yml) is configured separately. See [testing](docs/testing.md) and [deployment policy](docs/deployments.md). PGlite tests and fixture-backed browser journeys do not prove hosted Supabase or provider behavior.

Put each unit test next to the file it covers, with the same base name: `admin-login.tsx` and `admin-login.test.tsx` live in the same folder. A Storybook story for that component is `admin-login.stories.tsx` in that folder too. The same naming applies to modules (`user-profile.ts` and `user-profile.test.ts`) and route handlers (`route.ts` and `route.test.ts`).

Unit tests start with `describe`. Keep `beforeEach`, `afterEach`, and `it` inside that suite. Helpers that are not tests stay at module scope.

- Full local gate: `pnpm check` and `pnpm test`
- App types: `pnpm --filter my-dev-studio typecheck` and `pnpm --filter my-fitness-app typecheck`
- One file: `pnpm exec vitest run --project unit packages/ui/src/theme/ThemeProvider.test.tsx`
- Studio browser tests: `pnpm test:e2e:studio`
- Fitness browser tests: `pnpm test:e2e:fitness`
- Install browser dependencies first with `pnpm exec playwright install chromium`. Browser suites live in `apps/my-dev-studio/e2e` and `apps/my-fitness-app/e2e`.

Browser tests use local fixtures, not production accounts. If a required check cannot run, say what blocked it. Do not invent test output.

### Required manual feature documentation

Every new or changed feature **must** update a dedicated manual guide and the [manual testing index](docs/testing/manual/index.md) in its PR. For Notion roadmap tasks, also update the task's **How to test** section. Follow [the manual review contract](.agents/skills/mydevstudio-development/references/manual-feature-review.md), using disposable accounts and explicit prerequisites, links, routes, expected results and actual evidence. Unexecuted steps stay **Not run**.

## Pull requests

Keep the change focused. Review the diff for unrelated files and secrets. Update docs when a command, package boundary, or user-facing behavior changes.

Run `pnpm check` and `pnpm test` before opening the PR. For app UI or route changes, also run `pnpm --filter my-dev-studio build` when the change can affect the production build. Say which checks actually ran.

Shared backend modules must not import an app or its environment schema. App adapters bind shared factories to validated configuration, verified identity callbacks and cookie/response handling. Preserve owner filters, publication checks, origin checks, attempt limits and revision guards when extracting backend code. Do not add pure re-export shims in app features.

<!-- BEGIN:turborepo-agent-rules -->

### This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.

<!-- END:turborepo-agent-rules -->
