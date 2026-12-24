<!-- mystudio:agents.md:begin id=overview -->
<!-- Edit .agents/rules.yaml and source metadata, not the marked blocks. -->

# AGENTS.MD

## Project Overview

[mystudio](package.json) — MyStudio is a turborepo application for building websites, portfolios and PDF CVs in one private workspace.

PageForge builds sites, including portfolios. Studio is the signed-in workspace at `/studio`. These instructions apply across the repository.

### Apps and Packages

- `apps/`
  - [`devportfolio/`](apps/devportfolio/package.json) ([instructions](apps/devportfolio/AGENTS.md)) ([guide](apps/devportfolio/README.md))
  - [`devstudio/`](apps/devstudio/package.json) ([instructions](apps/devstudio/AGENTS.md)) ([guide](apps/devstudio/README.md))
  - [`storybook-app/`](apps/storybook-app/package.json) ([guide](apps/storybook-app/README.md))
- `packages/` ([guide](packages/README.md))
  - [`assistant/`](packages/assistant/package.json) — `@internal/assistant` ([guide](packages/assistant/README.md))
  - [`config/`](packages/config/package.json) — `@internal/config` ([guide](packages/config/README.md))
  - [`lib/`](packages/lib/package.json) — `@internal/lib`
  - [`pageforge/`](packages/pageforge/package.json) — `@internal/pageforge` ([guide](packages/pageforge/README.md))
  - [`trello/`](packages/trello/package.json) — `@internal/trello` ([guide](packages/trello/README.md))
  - [`types/`](packages/types/package.json) — `@internal/types` ([guide](packages/types/README.md))
  - [`utils/`](packages/utils/package.json) — `@internal/utils` ([guide](packages/utils/README.md))
- `public-packages/`
  - [`devtools/`](public-packages/devtools/package.json) — `@mystudio/devtools` ([guide](public-packages/devtools/README.md))
  - [`services/`](public-packages/services/package.json) — `@mystudio/services` ([guide](public-packages/services/README.md))
  - [`ui/`](public-packages/ui/package.json) — `@mystudio/ui` ([guide](public-packages/ui/README.md))

Use the [workspace map](.agents/skills/repo-architecture/references/workspace.md) to choose an owner. Check the owning manifest, catalog and implementation before changing an interface.

<!-- mystudio:agents.md:end id=overview -->

<!-- mystudio:agents.md:begin id=toolchains -->

## Languages and Toolchains

- Use Node.js `v26.13.1` and `pnpm@12.30.1`.
- Biome, Playwright, Next.js, React, Storybook, Tailwind CSS, Turborepo, TypeScript, Vite, Vitest.

Use the pins in `.nvmrc` and the root `packageManager`. Align workflow pins with them. Use `catalog:` for external dependencies and `workspace:*` for internal ones. Update manifests, the workspace catalog and lockfile together. Use Biome for lint and formatting.

<!-- mystudio:agents.md:end id=toolchains -->

<!-- mystudio:agents.md:begin id=session-start -->

## Session Start Protocol

1. Run `pwd`, `git rev-parse --show-toplevel` and `git status --short`. Read files before editing, preserve staged and unstaged work, and compare before copying between checkouts.
2. Read the [Studio app workflow](.agents/skills/repo-development/workflows/studio.md) before app edits and the relevant [skills](#skill-map). For a known file, go directly to the needed heading, prerequisites and source lines.
3. For discovery, use lookup before `grep`, `rg` or `find` across `apps`, `packages` or `public-packages`. Start with `pnpm --silent lookup "Button" --package @mystudio/ui --limit 1 --max-tokens 1000`. Replace the query and omit the package if unknown. Search exact export names, check every plausible owner against source and pass a result ID as the next query for details. See [lookup](.agents/skills/repository-lookup/SKILL.md) for cursors and budgets.
4. Keep reads of large catalogs and `DESIGN.md` bounded. For a skill symlink error, run `rg -n --glob SKILL.md "<keyword>" .agents/skills`. Check `git status` again before debugging failing tests, especially when shared UI has local edits.

<!-- mystudio:agents.md:end id=session-start -->

<!-- mystudio:agents.md:begin id=quick-start -->

## Quick Start

Install dependencies with `pnpm install --frozen-lockfile`.

For a first run, use `pnpm dev:setup` to create the app's local environment file and `pnpm dev:devstudio` to start the app. Setup never overwrites an existing file. For local sign-in, first run `pnpm supabase:setup` to start the database and apply local migrations, then use `pnpm dev:setup --supabase` instead. See [local setup](README.md#start-locally) for details and [browser tests](docs/testing.md#focused-runs) for fixtures.

<!-- mystudio:agents.md:end id=quick-start -->

<!-- mystudio:agents.md:begin id=commands -->

## Daily Commands

- `pnpm build:devportfolio` — Build the dedicated portfolio editor
- `pnpm build:devstudio` — Build MyStudio for production
- `pnpm check` — Check staged changes without writing
- `pnpm check:agents` — Check AGENTS.md without writing
- `pnpm check:design` — Check the DESIGN.md values without writing
- `pnpm check:health` — Run maintenance checks and save the report
- `pnpm check:quick` — Check lint, complexity and package exports
- `pnpm dev:both` — Start Studio and MyDevPortfolio together
- `pnpm dev:devportfolio` — Start MyDevPortfolio on port 3002
- `pnpm dev:devstudio` — Start MyStudio on port 3001
- `pnpm figma:diff` — For published Figma comparisons or syncs into code, use [design implementation](.agents/skills/design-implementation/SKILL.md) and the [release handoff](DESIGN.md#figma-ui-handoff)
- `pnpm generate:agents-md` — Regenerate this guide after changing its inputs
- `pnpm generate:artifacts` — Regenerate package catalogs and this guide
- `pnpm generate:catalogs` — Regenerate package catalogs
- `pnpm generate:design-md` — Refill the DESIGN.md values from the CSS
- `pnpm lookup` — Add a query to search all repository references
- `pnpm storybook` — Start Storybook on port 6006
- `pnpm supabase:start` — Start the local Studio database
- `pnpm supabase:start:full` — Include Supabase Studio
- `pnpm test` — Run unit tests, optionally filtered by path
- `pnpm test:affected` — Test what changed since origin/main
- `pnpm test:unit` — Run the unit projects in one Vitest invocation
- `pnpm typecheck` — Check root and workspace types
- `pnpm verify` — Run static and security checks, then affected typechecks and tests
- `pnpm verify:affected` — Run quick checks, affected types and tests
- `pnpm verify:full` — Run static and security checks, all typechecks and tests, builds and maintenance audits

For one test file or folder, run `pnpm test <path>` from the root, such as `pnpm test packages/utils/src/logger`. The argument matches every path that contains it, so pass a path instead of a bare file name. A wrong path also exits 0, so check the file count. For a story file, run `pnpm test:storybook <file>`; browser tests use their own `vitest.storybook.config.mts`. Use this instead of the `npx` command in the Storybook block. For a single package typecheck, run `pnpm exec tsc --noEmit -p .` inside the package and preserve its exit code. After adding a workspace dependency, run `pnpm install --offline` before typechecking.

<!-- mystudio:agents.md:end id=commands -->

<!-- mystudio:agents.md:begin id=hard-constraints -->

## Hard Constraints

- Only stage, commit or publish when requested. Production data changes, migrations, profile publication, role or ownership changes need explicit authorization.
- Enforce identity, authorization, RLS and ownership on the server. App adapters supply verified identity, validated configuration, cookies and responses. Preserve owner filters, publication, origin and attempt checks, and revision guards. Private or missing profiles never fall back to another owner.
- Keep secrets, private data, CV content, raw prompts and request bodies out of logs and commits. Preserve local environment files. Keep TypeScript, lint, test and security checks enforced. See [security](SECURITY.md).
- For persisted fields, cover types, validation, imports, saves and rendering for older documents. Every new site image field must pass through `private.pageforge_section_asset_ids` for publication approval and public image access.
- Edit the sources of generated files. For this guide, edit [project rules](.agents/rules.yaml), [project settings](repo-cli.json) or the relevant metadata. Run `pnpm generate:agents-md` and review the diff. Leave the Turbo and Storybook managed blocks intact.

<!-- mystudio:agents.md:end id=hard-constraints -->

<!-- mystudio:agents.md:begin id=skill-map -->

## Skill Map

Choose the row that matches the task. Follow linked skills in order and open only the relevant references. If no skill matches, use the manifest, catalog and nearest implementation.

### Process Skills

When the Superpowers skills are installed, use `brainstorming` for open design choices, `test-driven-development` before behavior changes and `verification-before-completion` before completion claims. Repository rules take precedence. See [optional skills](.agents/README.md#optional-user-installed-skills).

### Package and App Skills

| When you need to… | Skill |
| --- | --- |
| Find a symbol, guide or design rule | [repository-lookup](.agents/skills/repository-lookup/SKILL.md) |
| Keep a long task or session cheap | [save-tokens](.agents/skills/save-tokens/SKILL.md) |
| Decide where a change belongs | [repo-architecture](.agents/skills/repo-architecture/SKILL.md) |
| Set up the workspace or fix CI | [repo-workflow](.agents/skills/repo-workflow/SKILL.md) |
| Scope a product change and check business rules | [repo-product-direction](.agents/skills/repo-product-direction/SKILL.md) → [repo-business](.agents/skills/repo-business/SKILL.md) |
| Create or resume an implementation plan | [create-plan](.agents/skills/create-plan/SKILL.md) |
| Implement or debug Studio features and shared packages | [repo-development](.agents/skills/repo-development/SKILL.md) |
| Add or restructure a page, its heading, width or background | [developing-page](.agents/skills/developing-page/SKILL.md) |
| Build UI and document its states | [repo-ui](.agents/skills/repo-ui/SKILL.md) → [repo-storybook](.agents/skills/repo-storybook/SKILL.md) |
| Change site sections or PageForge blocks | [repo-sections](.agents/skills/repo-sections/SKILL.md) |
| Plan, design, review or organize work in Figma | [design-review](.agents/skills/design-review/SKILL.md) |
| Build from Figma, compare code with a design or use Code Connect | [design-implementation](.agents/skills/design-implementation/SKILL.md) |
| Review an interface in the browser | [repo-ui](.agents/skills/repo-ui/SKILL.md) |
| Write a manual testing checklist | [manual-feature-guide](.agents/skills/manual-feature-guide/SKILL.md) |
| Select checks and prepare a pull request | [repo-workflow](.agents/skills/repo-workflow/SKILL.md) → [repo-pr](.agents/skills/repo-pr/SKILL.md) |
| Review code, a diff or a pull request | [repo-review](.agents/skills/repo-review/SKILL.md) |
| Create a skill or shorten its instructions | [create-skill](.agents/skills/create-skill/SKILL.md) → [compact-context](.agents/skills/compact-context/SKILL.md) |
| Define a new subagent | [create-subagent](.agents/skills/create-subagent/SKILL.md) |
| Prepare a session handoff | [compact-context](.agents/skills/compact-context/SKILL.md) |

### Repository Agents

| When you need to… | Agent |
| --- | --- |
| Review MyStudio changes for auth, owner isolation, billing, origin-check and revision-conflict regressions. | [security-reviewer](.agents/agents/security-reviewer.md) |

<!-- mystudio:agents.md:end id=skill-map -->

<!-- mystudio:agents.md:begin id=conventions -->

## Conventions

Read [engineering conventions](docs/conventions.md) before changing code or package boundaries.

Name a file that exports only hooks in camelCase with the `use` prefix (e.g. `useIsMobile.ts`); use `.tsx` only for JSX and preserve the basename in companions. Join module roles with a hyphen (`chat-store.ts`, `chat-context.ts`), even when the module also exports a hook. A dot marks a companion of another file (`chat-store.test.ts`). Run `pnpm exec devtools check-conventions --changed` to check naming and source layout. See [convention checks](public-packages/devtools/README.md#convention-checks) for flags. Prefer explicit folder index.ts public exports for cross-folder imports; allow direct imports within the same folder, test support and barrel implementation. Respect package and server/client boundaries. Use `pnpm exec devtools check-conventions --rule barrel-imports` to review relative deep imports; barrel findings are advisory and require manual review.

### Placement and Public Interfaces

- Keep Next.js entry points and route-bound Server Actions in `apps/devstudio/src/app`. Pass fetched data, navigation and actions into screens. Group screens, server bindings and tests by domain under `src/features/<domain>`. Use `src/components` for page shells and menus, `src/i18n` for locale helpers, `src/styles` for global CSS and fonts, and `src/lib` across app features. Cache server-confirmed display fields with `useUserStorageSync` from Studio’s `src/features/account/user-store.ts`.
- Keep packages independent of apps. Import declared subpaths with at most two segments after the package name, such as `@internal/lib/services/profile`. Avoid forwarding modules, sibling source imports and deep aliases. Move exports, dependencies and callers together.
- `lib` owns domain services, repositories, private database clients in `src/db` and Studio quota policies. Use `@mystudio/services` subpaths for auth, billing, Redis cache, fixed-window rate limiting and notifications. Keep services in flat domain folders with export-only index files and colocated tests. Keep billing presentation in `@mystudio/ui/billing` and app-specific plans, storage and actions in Studio’s `src/features/billing`. Never import `@internal/*` or app code from `public-packages/`. Group tests by domain. Keep schemas and document models in `types` independently of config. Import `Database` and `Json` from `@internal/types/supabase`. Generic helpers belong in `utils`. Use `@internal/lib/services/calendar` with Studio calendar service bindings.
- Keep hooks, contexts, stores and storage adapters with the feature that owns them. Put generic state that other projects need in a public package, such as `@mystudio/services/storage`, `@mystudio/services/user` or `@mystudio/ui/toast`. Keep app-only state in the app. Keep portable visual components and their presentation contracts in `public-packages/ui/src`.
- Use `@internal/*` for private libraries and tools. Keep public npm packages under `public-packages/` with the `@mystudio` scope. Import UI through the public subpaths of `@mystudio/ui` in `public-packages/ui`.
- Keep `@mystudio/services`, `@mystudio/ui` and `@mystudio/devtools` free of workspace dependencies. Services and UI may list `@mystudio/devtools` as a dev dependency for their Vitest config. Hosts supply routes, translations, storage and data. Keep commands under `public-packages/devtools` and reusable presets in `public-packages/devtools/{biome,tsconfig,tsdown,vitest}`. Keep host overrides and Figma snapshots in `public-packages/devtools/mystudio/configs`. Each standalone check has a Commander entry in `checks/check-<name>.ts`. Configure command groups in `turbo.json` and project settings in `repo-cli.json`. See [package integration](docs/reference/shared-packages.md) and [CLI tools](public-packages/devtools/README.md).
- Consult the owning catalog before changing exports. Edit package guidance in `catalog.guide.md`, the manifest and source exports as needed. Run `pnpm generate:catalogs` and `pnpm check:catalogs`.

### MyStudio Page Domains

Read [product direction](.agents/skills/repo-product-direction/SKILL.md) for Studio and PageForge tickets or user-facing pages. Use Notion tickets and V12 screens for scope, content and flow. Keep existing URLs. Use the same names in Figma, React, architecture and docs. Some names below are planned and have no component yet, so search before importing one.

| Category | Directory | Page, layout and navigation | Purpose |
| --- | --- | --- | --- |
| Platform Pages | `platform` | `PlatformPage`, `PlatformLayout`, `PlatformNavigation` | Product pages, pricing, examples, templates, docs, legal and authentication. Some require sign-in. |
| Studio Pages | `studio` | `StudioPage`, `StudioLayout`, `StudioNavigation` | Signed-in site management, builders, Calendar, Assistant and account settings, including `/[username]/edit`. |
| Site Pages | `site` | `SitePage`, `SiteLayout`, `SiteNavigation` | User-created portfolios, shops, blogs and CVs. Sites may be public, private, password-protected or unpublished. |

Keep App and Workspace within Studio. Use one root `PageShell` for providers and compose each domain's header, navigation and footer in its layout. Studio screens render `StudioPage` from `@mystudio/ui/studio` instead of their own `<main>`; pass `background` there or to `PlatformLayout` for a page background. Keep shared components independent of these domains. Never call `notFound()` in `apps/devstudio/src/app/layout.tsx`. Return `null` from the layout lookup and let the route page call it. Next 16 tags this error as `NEXT_HTTP_ERROR_FALLBACK;404`.

### Shared UI and PageForge

- Search the [component catalog](UI-CATALOG.md#component-index) and confirm [public exports](public-packages/ui/package.json). Use subpaths such as `@mystudio/ui/button` and `@mystudio/ui/card`. Read the [variant guide](DESIGN.md#card) for cards. Preserve legacy consumers until their screens migrate.
- Extend existing styled compositions with [semantic tokens](public-packages/ui/src/styles/tokens/index.css). Compare light, dark and one alternate theme with the [live site](https://mydevstudio.vercel.app/). Use `gap-x-(--spacing-lg)` because `gap-x-lg` and `gap-y-sm` are absent from `spacing-utilities.css`. Storybook's `next/image` stand-in needs `absolute inset-0 size-full` for `fill`. Use generic glyphs with brand names in Lucide 1.x.
- Put reusable sections, chat presentation and portable controls in UI. Keep homepage sections, preview data and styles in `apps/devstudio/src/features/platform/home`. Assistant workflows and PDF rendering belong in `assistant`. Keep routes, credentials and data access with their owners.
- Build shared primitives in [UI sections](public-packages/ui/src/sections). Put PageForge code in one of four folders: `editor` (screens), `renderer` (page display), `document` (rules without React) or `catalog` (ready-made designs). Checks fail on any other top folder. Align the [schema](packages/types/src/page/pageforge/schema.ts), SQL `site_sections_document_check`, `save_site_page` variant checks and [renderer](packages/pageforge/src/renderer/PageComposition.tsx). Starters use `starter-kit.ts` from `packages/pageforge/src/catalog/templates/block-templates.ts`.
- Check `isPlaceholderUsername()` before linking public profiles with a default `cv-<uuid>` username. Match homepage and README claims to the [feature inventory](docs/features.md), including setup requirements. Keep both `packages/config/src/i18n/messages/{en,tr}/home.ts` FAQs aligned with visible feature cards.

### Environment and Database

Studio binds `@internal/config/env` in `apps/devstudio/src/env/index.ts`. Update the owning schema and environment example together. Studio uses `packages/config/src/env/index.ts`. Expose public keys through `experimental__runtimeEnv` and keep shared modules independent of app env. See [environment configuration](docs/conventions.md#environment-configuration).

Studio owns the Supabase configuration and migrations for all apps. Add migrations under `apps/devstudio/supabase/migrations` and run the [app-specific local helpers](README.md#local-database-commands) from the root.

### Editing and Agent Files

Edit canonical files in `.agents/{skills,agents,hooks,plans}`. Claude directories are symlinks. Only Claude Code runs hooks from `.claude/settings.json`. Preview links with `pnpm skills symlink --dry-run`. See the [agent guide](.agents/README.md).

Re-read files after `pnpm exec biome check --write <paths>`. On macOS use `sed -i ''` for in-place edits.

<!-- mystudio:agents.md:end id=conventions -->

<!-- mystudio:agents.md:begin id=verification -->

## Verification Gates

| Change | Targeted checks |
| --- | --- |
| Markdown or agent instructions | `pnpm check:docs` and `pnpm check:links`. Add `pnpm check:skills` for skills. |
| TypeScript or shared UI | Run affected Vitest tests and typechecks. Exercise relevant UI stories. |
| Next.js routes, actions or config | Run route or action tests, typecheck and build the affected app. |
| Database, RLS or migrations | Review authorization and ownership explicitly and record evidence. |
| Navigation, publication or UI flows | Run relevant fixture-backed Playwright tests. |
| Exports or package boundaries | Run `pnpm check:exports`, `pnpm check:imports` and affected typechecks. |
| Tooling, Turbo or CI | Run relevant checks and affected builds. Inspect workflow changes. |

Other checks: `pnpm lint`, `pnpm build`.

### Testing

Colocate same-basename tests and stories with source, including `route.test.ts`. Put cases and lifecycle hooks inside `describe` and helpers at module scope. Start DOM view tests with `// @vitest-environment jsdom`. For browser tests run `pnpm exec playwright install chromium`, `pnpm --filter mystudio build:e2e` and `pnpm test:e2e`. CI skips the Studio browser suite while `browser-studio` in [ci.yml](.github/workflows/ci.yml) has `if: false`, so run affected journeys locally. Use fictional fixtures. Report local, hosted and provider verification separately.

### Required Manual Feature Documentation

Update the feature checklist and contents entry in the [Studio guide](docs/testing/manual-testing.md#contents) for every new or changed feature in the same PR. For Notion roadmap tasks also update **How to test**. Record prerequisites, clickable URLs, routes, actions and expected and actual results. Mark unexecuted steps **Not run**. Follow the [manual review contract](.agents/skills/manual-feature-guide/references/manual-feature-review.md).

### Pull Requests

Follow the [commit and pull request conventions](docs/conventions.md#tests-commits-and-documentation).

Review the diff for scope and secrets. Update docs for changed commands, boundaries or behavior. During implementation run `pnpm check:quick` and focused tests. For a small change, run only the matching tests and affected typechecks, then say which wider checks you skipped. After a larger change, run `pnpm verify` once at the end. Tell the user before a small request spreads across packages. Add relevant builds for UI, routes or runtime configuration. Confirm the affected selection includes local changes and new workspaces. Run full checks if uncertain.

If a PR changes what an `@mystudio/*` package ships, run `pnpm changeset` and include the generated `.changeset/*.md` file in the PR. Check the planned releases with `pnpm changeset:status`. See [changesets](docs/conventions.md#changesets) for scope and version choices.

Before a PR run `pnpm verify:full`. Report actual results, skipped checks and blockers. See [Verify](.github/workflows/ci.yml), [PR health and quality](.github/workflows/pr-health.yml) and [browser CI](.github/workflows/e2e.yml).

<!-- mystudio:agents.md:end id=verification -->

<!-- mystudio:agents.md:begin id=topic-docs -->

## Topic Docs and When to Read

Use the [workflow index](docs/README.md#current-studio-workflows) to locate a manual checklist and the [design system](DESIGN.md) for visual decisions. For package moves, read [placement rules](docs/conventions.md#where-code-goes) and [boundaries](docs/architecture.md#enforced-workspace-boundaries). When testing the design skills, use the evaluation cases for [design review](.agents/skills/design-review/references/evaluation.md) and [design implementation](.agents/skills/design-implementation/references/evaluation.md).

- [Documentation](docs/README.md) — Use this index when the owning guide is unclear.
- [Architecture](docs/architecture.md) — Use this guide for package ownership, request boundaries and data flow.
- [Engineering conventions](docs/conventions.md) — Use this guide for placement, dependencies, imports, localization or validation.
- [App deployments and free GitHub Actions](docs/deployments.md) — Use this guide to check how CI selects a production release and to find the workflow that owns it.
- [UI foundation register](docs/designs/ui-foundation.md) — Migration plan · Figma foundations · Token reconciliation · Shared theme extraction
- [UI token, effect and shadow audit](docs/designs/ui-token-effect-audit.md) — Use this plan for one component, family, composition or category at a time.
- [MyStudio guides](docs/dev-studio/README.md) — Read this when the change is about the portfolio studio: accounts, publication, sections, CV import, premium access, billing, or the assistant.
- [Evidence records](docs/evidence/README.md) — Open a record to see what was done on a past date.
- [Features](docs/features.md) — Read this to see what MyStudio currently does, which capabilities need OpenAI, Redis, or Stripe, and which flows are still local or sandbox-only.
- [Observability](docs/observability.md) — Read this before adding logs, changing log levels, or planning hosted error monitoring.
- [MyDevPortfolio and Studio route ownership](docs/reference/mydevportfolio.md) — MyDevPortfolio runs on port 3002 and edits portfolios.
- [PageForge routing, ownership and release boundaries](docs/reference/pageforge-release-boundaries.md) — This decision record guides the generic workspace, database and publishing work.
- [Portfolio table RLS review](docs/reference/portfolio-table-rls-review.md) — Historical review.
- [Shared packages in MyStudio](docs/reference/shared-packages.md) — Use this guide to connect packages to a MyStudio app.
- [Testing and verification](docs/testing.md) — Use this guide to choose a check, run one suite or interpret CI.
- [Manual testing](docs/testing/manual-testing.md) — For a feature review, read the shared prerequisites and its checklist below.

<!-- mystudio:agents.md:end id=topic-docs -->

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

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
