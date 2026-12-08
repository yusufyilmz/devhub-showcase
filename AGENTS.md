# Working on MyDevStudio

`devhub-showcase` is a pnpm/Turborepo monorepo for MyDevStudio (pageforget, portfolio and CV), Storybook, and shared packages. These instructions apply repository-wide; app-specific `AGENTS.md` files add scoped rules. The root `CLAUDE.md` directs Claude to this file for applicable repository rules, so keep one shared source of instructions. Read files before editing and preserve unrelated work.

## Quick commands

| Task                          | Command                                                     |
| ----------------------------- | ----------------------------------------------------------- |
| Install                       | `pnpm install --frozen-lockfile`                            |
| Studio dev server (port 3001) | `pnpm dev:studio`                                           |
| Studio build                  | `pnpm build:studio`                                         |
| Bounded lookup                | `pnpm lookup catalog "<query>" --limit 1 --max-tokens 1000` |
| Unit tests (every workspace)  | `pnpm test` (Turbo, cached per package)                     |
| Unit tests, one Vitest run    | `pnpm test:unit`                                            |
| Tests for changed files       | `pnpm test:affected`                                        |
| CLI or tools tests            | `pnpm test:cli`, `pnpm test:tools`                          |
| Studio end-to-end tests       | `pnpm test:e2e` (not working currently)                     |
| Typecheck                     | `pnpm typecheck`                                            |
| Lint                          | `pnpm lint`                                                 |
| Format                        | `pnpm format`                                               |
| Docs and links                | `pnpm check:docs`, `pnpm check:links`                       |
| Fix docs formatting           | `pnpm fix:docs`                                             |
| Pre-PR checks                 | `pnpm check && pnpm test`                                   |
| Full verification             | `pnpm verify`                                               |

## Confirm the checkout

When shell access exists, run `pwd`, `git rev-parse --show-toplevel`, and `git status --short` before changing files. Use the checkout or worktree explicitly selected by the user; never assume that similarly named folders (including `devhub-showcase` and `devhub-showcase-1`) are interchangeable. If only a remote GitHub checkout is accessible, say so and do not claim local edits or verification.

Preserve existing staged and unstaged work. Apply only the requested changes; do not copy whole files from another checkout without comparing them. Do not stage, commit, or publish changes unless requested. Report verification from the checkout where it actually ran.

## Product direction

MyDevStudio is becoming a site platform: **PageForge** (site builder; Portfolio Builder is one use case), **Studio** (one signed-in workspace at `/studio`), optional app pages (Calendar first). Work comes from the Notion board "Devhub showcase" as feature tickets (`PFG-0xx`) and V12 screen tickets. V12 mockups supply content and flow; the deployed site at <https://mydevstudio.vercel.app/> sets the visual quality bar. Read the [product direction skill](.agents/skills/mydevstudio-product-direction/SKILL.md) before any ticket or user-facing page.

Every UI change follows the active theme (semantic tokens, never new hex values), extends an existing styled composition instead of writing bare markup, and is checked with screenshots against the live site in light, dark and one alternate theme.

## Apps and packages

Workspace members are `apps/*`, `packages/*`, and `tools/*`. The Next.js app package name is `my-dev-studio`. Shared packages use the `@shared/*` name. There is no `apps/web` package.

| Location | Name | Responsibility |
| --- | --- | --- |
| `apps/my-dev-studio` | `my-dev-studio` | Next.js routes, API handlers, and feature data access |
| `apps/storybook-app` | `storybook-app` | Storybook. Stories load from `packages/**/src` and `apps/my-dev-studio/views` |
| `packages/ui` | `@shared/ui` | Controls, sections, studio and portfolio surfaces, theme, and global CSS |
| `packages/config` | `@shared/config` | App configuration, portfolio templates, and page copy including the home FAQ |
| `packages/types` | `@shared/types` | Shared types, schemas, and the domain definitions they validate |
| `packages/billing` | `@shared/billing` | Stripe billing adapters, entitlements and premium access |
| `packages/calendar` | `@shared/calendar` | Shared agenda/calendar controls and Google integration |
| `packages/env` | `@shared/env` | Shared T3/Zod environment schema and validation |
| `packages/i18n` | `@shared/i18n` | Locales, typed English and Turkish message catalogs, and formatting helpers |
| `packages/lib` | `@shared/lib` | Shared services, repositories, schemas, database clients and Redis cache |
| `packages/auth` | `@shared/auth` | Session helpers and Google sign-in |
| `packages/notifications` | `@shared/notifications` | Web push delivery and notification helpers |
| `packages/assistant` | `@shared/assistant` | Assistant/chat/companion, portfolio/studio compositions and CV rendering |
| `packages/runtime` | `@shared/runtime` | Shared runtime helpers, including notifications |
| `packages/utils` | `@shared/utils` | Logging and other shared utilities |
| `packages/trello` | `@shared/trello` | Trello board UI |

Read [Studio app instructions](apps/my-dev-studio/AGENTS.md) when editing that app; extend this root file.

`apps/my-dev-studio` keeps routes, screens, and app bindings in separate folders. `app/` contains only `page`, `route`, `actions`, and other Next.js page variants. Studio-only screens live in `views/`. Calls that use or combine services, including API and server functions for this app, live in `services/<domain>`. Reusable UI belongs in `@shared/ui`, reusable services in `@shared/lib`, and generic helpers in `@shared/utils`. Placement details are in [docs/conventions.md](docs/conventions.md#where-code-goes). Package boundaries are in [docs/architecture.md](docs/architecture.md).

Import portable UI from `@shared/ui`. Pass fetching and navigation in from the app. Do not add a file that only re-exports a shared component. Do not move auth, database access, or route handlers into `packages/ui`.

## Services and utilities

`@shared/lib` owns service and repository implementations, organized by layer under `packages/lib/src`: `db/`, `repositories/`, `services/`, `types/`, and `schemas/`. Within `services/` and `repositories/`, group implementations and tests into domain folders instead of placing every file at the layer root. Keep shared database code under `db/`. See [packages/lib/CATALOG.md](packages/lib/CATALOG.md).

`@shared/lib` also owns profile/section validation, typed database clients and database/chat models. Generic helpers belong in `@shared/utils`. Import shared profile, page, portfolio and section contracts from `@shared/types`, which is independent of `@shared/config`.

Do not add a file in one package that only re-exports another package’s implementation, especially through relative paths into a sibling folder (for example a feature module that only forwards another package’s implementation). That creates a hidden dependency, breaks package boundaries, and invites cyclic workspace deps. Import the owning service export, such as `@shared/lib/services/profile`. Keep database clients and repositories private to `@shared/lib`. When code changes ownership, update package exports, dependencies and callers together; do not leave forwarding packages or compatibility shims.

### Package export paths

In each workspace package’s `package.json` `exports`, prefer shallow public entry points. Use at most **two** path segments after the package name:

- One segment: `@shared/types`, `@shared/lib/profile`, `@shared/lib/fitness`
- Two segments: `@shared/lib/services/workspace`, `@shared/lib/services/pageforge-drafts`

Do **not** add deep export keys or tsconfig path aliases such as `@shared/types/supabase/database.types` or `@shared/lib/fitness/task/service/task-service`. Expose implementations through shallow layer entry points (`./services/task`, `./services/profile`) or a package barrel (`./types`, `./schemas`, `./fitness`). Import `Database`, `Json`, and row types from `@shared/types`, not from generated file paths.

## Reuse shared UI

Always build interface from `packages/ui`. Check [packages/ui/CATALOG.md](packages/ui/CATALOG.md) before writing markup. Primitive controls, layout, theme tokens and global CSS live there. Assistant/chat/companion, studio and portfolio compositions live in `packages/assistant`, including sections, examples and CV rendering. Import feature surfaces from their declared `@shared/assistant/*` entry points. Import a control as `@shared/ui/{folder}`.

Build screens from `@shared/ui` controls. A screen used only by MyDevStudio lives in `apps/my-dev-studio/views`. Homepage blocks live in `packages/ui/src/sections/home-section`, import as `@shared/ui/home-section`, and compose the shared controls. The Studio homepage screen is `apps/my-dev-studio/views/home/HomePage.tsx`.

If the catalog has no component that fits, add it in `packages/ui`. All workspace `CATALOG.md` files are generated. Edit the package's `catalog.template.md` for authored guidance, or `package.json`/source exports for the generated reference, then run `pnpm generate:catalogs`. UI registry sections still use `packages/ui/src/registry.json`. Do not hand-edit generated catalogs; verify with `pnpm check:catalogs`. Use `--package @shared/ui` to select one package.

## Keep feature descriptions current

Check homepage and README claims against [the feature inventory](docs/features.md), including configuration requirements for AI, scheduled discovery, browser push, LinkedIn email forwarding and Stripe test checkout. Keep the homepage FAQ (`packages/i18n/src/messages/en/home.ts`, with the Turkish answers in `packages/i18n/src/messages/tr/home.ts`) aligned with the visible feature cards. The inventory names where each feature's code lives.

## State and removed directories

Views receive data or request functions from routes or `services/`. Cache server-confirmed display fields with `useUserStorageSync` from `@shared/runtime/user`. Do not recreate removed home, reviews, portfolio, platform, or chat feature folders.

## AI lookup guide — find relevant references

Use the read-only lookup CLI before opening large catalogs, skills, docs or design references. Run from the repository root with Node from `.nvmrc` and pnpm from `package.json`:

```sh
pnpm --silent lookup catalog "button" --package @shared/ui --limit 2
pnpm --silent lookup symbol Button --package @shared/ui
pnpm --silent lookup skills "workspace" --limit 2
pnpm --silent lookup docs "revision conflicts" --limit 2
pnpm --silent lookup design "spacing" --limit 1
```

Query rules, paging and budgets are in the [repository lookup skill](.agents/skills/repository-lookup/SKILL.md) and the [full CLI usage](tools/cli/README.md#token-bounded-repository-lookup). Lookup results are discovery context: a catalog row does not prove an import works, so verify the declared export and source.

In Claude Code, a hook blocks whole-file reads of `CATALOG.md` and `DESIGN.md` over 8KB. Use the lookup commands above, or read with `offset` and `limit`.

## Skills and repository checks

Canonical skills live in `.agents/skills`. Use [the repository skills guide](.agents/README.md) for authoring and discovery, `pnpm check:skills` for validation, and `pnpm cli:skills symlink --dry-run` to inspect optional editor links. An evidence marker is not proof that a test passed.

`.agents` is the shared source for every coding agent: `skills/`, `agents/` (Claude Code subagent files), `hooks/` (shell scripts) and `plans/`. `.claude/skills`, `.claude/agents` and `.claude/hooks` are symlinks into it; edit the `.agents` copy. `.claude/settings.json` is Claude Code configuration and is the only file that wires hooks, so other agents (for example Codex or ChatGPT) read `AGENTS.md` and the skills but do not run these hooks. The hooks only enforce rules already written in this file.

### Process skills

Read the matching process skill before its work. For audits and maintenance of `AGENTS.md` / `CLAUDE.md`, use the `claude-md-improver` skill from the `claude-md-management` plugin.

General process skills come from the developer's user-level Superpowers install, not this repository: `using-superpowers` at the start of work, `brainstorming` while a feature or behavior change is still open, `test-driven-development` before production code for a behavior change, and `verification-before-completion` before claiming work is complete, fixed, or passing. Invoke them with the Skill tool. A Claude Code session-start hook (`.claude/settings.json`) reminds the agent to do this. This file and the repository skills win on any conflict (for example colocated tests, `.agents/plans`, and the checks under Testing).

## Skill map

This is the canonical skill map. Read only the skills relevant to the current task; do not load all skills at session startup. Repository skills take precedence over generic specialist guidance.

1. Identify the affected apps and packages.
2. Read the matching repository skills below.
3. Check for relevant global specialist skills.
4. Read [topic documentation](#topic-documentation) only when necessary.
5. Apply the required [verification gates](#verification-gates).

### Process and authoring skills

Plans live under `.agents/plans`; subagents live in `.agents/agents` (linked as `.claude/agents`), never under `.agents/plans`. The create-plan helper records completion evidence but cannot prove a test passed: do not check off a task without actual verification.

| Work area | Repository skill |
| --- | --- |
| Repository discovery: before opening a large catalog, doc, skill reference, or design note | [Repository lookup](.agents/skills/repository-lookup/SKILL.md) |
| Implementation planning | [Create plan](.agents/skills/create-plan/SKILL.md) |
| Skill authoring | [Create skill](.agents/skills/create-skill/SKILL.md) |
| Subagent authoring | [Create subagent](.agents/skills/create-subagent/SKILL.md) |

### Package and app skills

Read the skill for every package affected by the task. For shared card components, also read the [Card variant guide](DESIGN.md#card).

| Work area | Repository skill |
| --- | --- |
| Workspace, dependencies and CI | [Development](.agents/skills/mydevstudio-development/SKILL.md) |
| Product rules and billing | [Business rules](.agents/skills/mydevstudio-business/SKILL.md) |
| Notion tickets, V12 screens, visual quality bar and theming | [Product direction](.agents/skills/mydevstudio-product-direction/SKILL.md) |
| PageForge sections and variants | [Sections](.agents/skills/mydevstudio-sections/SKILL.md) |
| Shared UI, buttons, cards and themes | [UI package](.agents/skills/developing-ui-package/SKILL.md) |
| Studio App Router and services | [Studio app](.agents/skills/developing-my-dev-studio-app/SKILL.md) |
| Storybook | [Storybook](.agents/skills/developing-storybook-app/SKILL.md) |
| Configuration and localization | [Config package](.agents/skills/developing-config-package/SKILL.md) |
| Services, repositories and database | [Lib package](.agents/skills/developing-lib-package/SKILL.md) |
| Authentication | [Auth package](.agents/skills/developing-auth-package/SKILL.md) |
| Chat, companions and editor | [Assistant package](.agents/skills/developing-assistant-package/SKILL.md) |
| CV and PDF generation | [CV package](.agents/skills/developing-cv-package/SKILL.md) |
| Browser hooks and runtime state | [Runtime package](.agents/skills/developing-runtime-package/SKILL.md) |
| Shared utilities | [Utils package](.agents/skills/developing-utils-package/SKILL.md) |
| Board and Trello UI | [Trello package](.agents/skills/developing-trello-package/SKILL.md) |

Use these current ownership boundaries when older skills describe previous layouts:

- `@shared/ui/sections` owns section renderers and editors; `@shared/assistant` owns portfolio editor composition, chat, companions, and CV/PDF generation.
- Studio routes live under `app/`, screens under `views/`, and service bindings under `services/`.
- Studio development and builds use the configured Next.js Turbopack workflow. Run workspace scripts rather than inventing alternative bundler commands.

### Global specialist skills

These may be installed at user level for Codex or Claude Code. Check availability before using one; **do not assume it exists in CI or on another developer's machine.** Never add fake repository paths to globally installed skills. Repository rules, package ownership, naming conventions, security requirements, and verification gates win when global guidance conflicts.

| Work area                   | Global skills                      |
| --------------------------- | ---------------------------------- |
| React performance           | `vercel-react-best-practices`      |
| Component architecture      | `vercel-composition-patterns`      |
| Next.js App Router          | `next-best-practices`              |
| UI/UX and templates         | `ui-ux-pro-max`, `frontend-design` |
| Accessibility and UI review | `web-design-guidelines`            |
| Animation and interactions  | `impeccable`, `animate`            |
| Storybook testing           | `storybook`                        |
| Vitest optimization         | `vitest`                           |
| Browser and E2E testing     | `playwright-best-practices`        |
| Supabase and PostgreSQL     | `supabase-postgres-best-practices` |
| Turborepo and CI            | `turborepo`                        |
| Web performance             | `performance`                      |

## Agent workflow

### Hard constraints

- Work in the user-selected checkout. Preserve unrelated, staged, and unstaged changes.
- Respect package boundaries; import through declared package exports and reuse existing shared UI.
- Keep authentication, authorization, RLS, and ownership checks on the server.
- Do not expose secrets, raw prompts, CV content, private user data, or sensitive request bodies.
- Do not edit generated catalogs or build artifacts instead of their sources.
- Do not relax TypeScript, lint, test, or security rules merely to make checks pass.
- Do not modify production data, run production migrations, publish profiles, or change ownership without explicit authorization.
- Never claim a test, build, review, or deployment passed without fresh execution evidence.

Detailed requirements: [Architecture](docs/architecture.md), [Conventions](docs/conventions.md), [Security](SECURITY.md), and [Design system](DESIGN.md).

### Verification gates

Run the smallest useful checks while developing. Before opening a PR, run the full project gates required below and report failures, blocked checks, and skipped checks accurately.

| Change type | Minimum targeted verification |
| --- | --- |
| Markdown, docs, or agent instructions | `pnpm check:docs`, `pnpm check:links --no-external`; also `pnpm check:skills` for skills |
| TypeScript utilities and domain logic | Affected Vitest tests and `pnpm typecheck` |
| React components and shared UI | Affected unit tests, typecheck, and relevant Storybook stories |
| Next.js routes, Server Actions, or configuration | Route tests, typecheck, and affected app build |
| Database, RLS, and migrations | No automated PGlite tests remain; cover authorization/ownership by explicit review and say so |
| UI flows, navigation, and publication | Relevant Playwright tests with safe fixtures |
| Package exports or workspace boundaries | `pnpm check:exports`, `pnpm check:architecture`, and affected typechecks |
| Tooling, Turbo, dependencies, and CI | Relevant checks and affected builds; inspect workflow changes |
| Full verification | `pnpm run verify` |

**Before a PR:** run `pnpm check` and `pnpm test`; build affected apps when UI, routes, or runtime configuration may change. Do not silently skip failed or unavailable checks.

Every new or changed user-facing feature also requires its feature section and contents entry in the [manual testing document](docs/testing/manual-testing.md#index). Follow the [verification workflow](.agents/skills/mydevstudio-development/references/workflow.md).

### Topic documentation

Read only the relevant topic docs for the task; do not load the entire documentation tree at startup. Use clickable local links so the repository's link checker can detect deleted or moved documents.

| Topic | Documentation |
| --- | --- |
| Product features | [Features](docs/features.md) |
| Architecture | [Architecture](docs/architecture.md) |
| Development conventions | [Conventions](docs/conventions.md) |
| Design system | [Design system](DESIGN.md) |
| PageForge sections | [Section system](docs/dev-studio/section-system.md) |
| PageForge migrations | [Section migration](docs/reference/pageforge-section-migration.md) |
| Authentication, privacy, ownership | [Security](SECURITY.md) |
| Testing and coverage | [Testing](docs/testing.md) |
| Manual verification | [Manual testing guide](docs/testing/manual-testing.md#index) |
| Deployment | [Deployment policy](docs/deployments.md) |
| Monitoring | [Observability](docs/observability.md) |
| Additional topic references | [Documentation index](docs/README.md) |

Use `pnpm check:links --no-external` to validate these local Markdown paths. Markdown syntax itself does not fail a build when a target is removed; the link-checking command provides that enforcement.

## Dev environment

Use `.nvmrc` for Node (currently `v26.13.1`) and the root `package.json` `packageManager` for pnpm (currently `12.26.0`; Node engine `>=26`). Workflow files under `.github/workflows` pin pnpm separately; update them together with `packageManager`. Check active versions before running commands. Install with `pnpm install --frozen-lockfile`. External dependencies use `catalog:`; internal packages use `workspace:*`. Change catalog versions, package manifests and the lockfile together.

- Studio dev server: `pnpm --filter my-dev-studio dev` (port 3001)
- Targeted builds: `pnpm build:studio`
- One package: `pnpm --filter <package-name> <script>`
- Storybook: `pnpm --filter storybook-app storybook`
- Clear the Storybook optimizer cache: `pnpm --filter storybook-app storybook:clean`
- Stop Storybook: `pnpm --filter storybook-app storybook:kill`
- Workspace check: `node .agents/skills/mydevstudio-development/scripts/check-workspace.mjs`

Lint and format with Biome. Do not add ESLint. Do not relax Biome or TypeScript rules to get a green check. Do not hand-edit generated Next.js files.

Before changing a public export, read the owning `packages/<package>/CATALOG.md`; CV rendering and assistant work both use [the assistant catalog](packages/assistant/CATALOG.md). Catalogs are generated, not hand-edited.

## Environment configuration

Each app owns a T3/Zod module (`apps/my-dev-studio/env.ts`); import it instead of reading `process.env`. Add a setting to the `server` or `client` schema and the app's `.env.example` together; public settings also need a `process.env.NEXT_PUBLIC_*` entry in `experimental__runtimeEnv`. Never overwrite local `.env.local` files or copy real credentials anywhere. Shared packages must not import an app's env module. Full rules: [environment configuration](docs/conventions.md#environment-configuration).

## Storybook deployment

Build with `pnpm --filter storybook-app build-storybook` (output `apps/storybook-app/storybook-static`). Deployed stories use fictional fixtures only. Pages workflow and asset-path rules: [Storybook on GitHub Pages](docs/deployments.md#storybook-on-github-pages).

## Data and security

These extend the [hard constraints](#hard-constraints). A client-supplied id, username, or profile field is not authority. Keep each owner's records isolated. A missing or private profile must not fall back to someone else's content. Respect revision conflicts.

Update types, validators, save and import boundaries, and rendering together when a persisted field changes. Keep compatibility for documents that omit the field. Do not commit credentials or private exports. See [SECURITY.md](SECURITY.md).

## Testing

CI is [`.github/workflows/ci.yml`](.github/workflows/ci.yml): required code, unit, Storybook and production build checks feed the named `Verify` gate before affected Studio deployments. Pull requests also run [`.github/workflows/quality-pr.yml`](.github/workflows/quality-pr.yml) (lint, format, catalogs, exports, docs, skills, architecture, unit tests, and audit). Inspect the workflow for the current job split and browser blocking policy; the standalone [browser workflow](.github/workflows/e2e.yml) is configured separately. See [testing](docs/testing.md) and [deployment policy](docs/deployments.md). Fixture-backed browser journeys do not prove hosted Supabase or provider behavior.

Put each unit test next to the file it covers, with the same base name: `admin-login.tsx` and `admin-login.test.tsx` live in the same folder. A Storybook story for that component is `admin-login.stories.tsx` in that folder too. The same naming applies to modules (`user-profile.ts` and `user-profile.test.ts`) and route handlers (`route.ts` and `route.test.ts`).

Unit tests start with `describe`. Keep `beforeEach`, `afterEach`, and `it` inside that suite. Helpers that are not tests stay at module scope.

- App types: `pnpm --filter my-dev-studio typecheck`
- One file: `pnpm exec vitest run packages/ui/src/theme/ThemeProvider.test.tsx`
- Studio browser tests: `pnpm test:e2e:studio`
- Install browser dependencies first with `pnpm exec playwright install chromium`. Browser suites live in `apps/my-dev-studio/e2e`.

Browser tests use local fixtures, not production accounts. If a required check cannot run, say what blocked it. Do not invent test output.

### Required manual feature documentation

Every new or changed feature **must** update its section and contents entry in the [manual testing document](docs/testing/manual-testing.md#index) in its PR. For Notion roadmap tasks, also update the task's **How to test** section. Follow [the manual review contract](.agents/skills/mydevstudio-development/references/manual-feature-review.md), using disposable accounts and explicit prerequisites, links, routes, expected results and actual evidence. Unexecuted steps stay **Not run**.

## Pull requests

Keep the change focused. Review the diff for unrelated files and secrets. Update docs when a command, package boundary, or user-facing behavior changes.

Run the PR gate under [Verification gates](#verification-gates) and say which checks actually ran.

Shared backend modules must not import an app or its environment schema. App adapters bind shared factories to validated configuration, verified identity callbacks and cookie/response handling. Preserve owner filters, publication checks, origin checks, attempt limits and revision guards when extracting backend code. Do not add pure re-export shims in app features.

<!-- BEGIN:turborepo-agent-rules -->

## This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:

   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```

4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
