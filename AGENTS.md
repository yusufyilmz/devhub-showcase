# Working in DevHub Showcase

These rules apply across this pnpm/Turborepo monorepo. Root `CLAUDE.md` points here. Read the scoped instructions for [MyDevStudio](apps/my-dev-studio/AGENTS.md) or [Mezatonline](apps/mezatonline/AGENTS.md) before editing an app.

## Confirm the checkout

Run `pwd`, `git rev-parse --show-toplevel` and `git status --short` before editing. Work in the selected checkout, read files before changing them and preserve staged and unstaged work. Compare before copying across checkouts. Stage, commit or publish only when requested. Identify remote-only access and report checks where they actually ran.

## Dev environment

Use Node from `.nvmrc` and pnpm from the root `packageManager`. Install with `pnpm install --frozen-lockfile`. Keep workflow pnpm pins aligned. Use `catalog:` for external dependencies and `workspace:*` for internal ones. Update manifests, workspace catalog and lockfile together. Use Biome for lint and formatting.

## Quick commands

- MyDevStudio runs on port 3001 with `pnpm dev:studio`. Build with `pnpm build:studio`.
- Mezatonline runs on port 3100 with `pnpm --filter mezatonline dev`. Build with `pnpm --filter mezatonline build`.
- Run `pnpm devstudio:db:start` or `pnpm mezatonline:db:start` for the owning local database. Use `db:start:full` when you need Supabase Studio. Run `pnpm storybook` for the current UI and shared theme on port 6006. Use `pnpm storybook:old` on port 6007 only for legacy comparisons and existing Studio views.
- Tests: `pnpm test` (Turbo), `pnpm test:unit` (single Vitest run), `pnpm test:affected` (changed workspaces). One file: `pnpm exec vitest run --project <workspace-name> <file>`.
- More commands and fixture builds: [development workflow](.agents/skills/mydevstudio-development/references/workflow.md). Workspace sanity check: `node .agents/skills/mydevstudio-development/scripts/check-workspace.mjs`.

## Working notes

- Commands: on macOS `sed -i` needs a suffix (`sed -i ''`). For multi-line edits, use the editor tool or a short Python script.
- Tests: from the repo root, `pnpm exec vitest run --project <name> [--project <name>] <files or dirs>` (names: `@shared/lib`, `@shared/ui`, `@shared/ui_old`, `@shared/cli`, `@shared/assistant`, `my-dev-studio`). Without `--project` the run fails on a Storybook `groupOrder` conflict. App view tests that render the DOM need `// @vitest-environment jsdom` on the first line.
- Typecheck: `cd packages/<pkg> && pnpm exec tsc --noEmit -p .`. Don't pipe it, or the exit code is lost.
- Formatting: `pnpm exec biome check --write <paths>` rewrites files in place, so re-read any file you touched before editing it again.
- New workspace dependency: run `pnpm install --offline` before typechecking.
- Python subprocesses can't find `rg`. Walk the tree with `pathlib` instead.
- Shared context and hooks: put them in `packages/runtime/src/<domain>` and import them from `@shared/runtime/<domain>`. State providers live there too, next to their context (for example `@shared/runtime/studio`). Keep shared visual components in `packages/ui/src`.
- Sections: Build shared section primitives in `packages/ui/src/sections`. Each `*Section.tsx` file renders its view directly.
- For PageForge sections, keep the [schema](packages/types/src/page/pageforge/schema.ts), SQL `site_sections_document_check`, variant checks in `save_site_page` and the [existing renderer](packages/ui_old/src/pageforge/page-composition) aligned. Use [shared section primitives](packages/ui/src/sections) for new UI. Starters live in `packages/lib/src/services/pageforge/block-templates.ts` and use `starter-kit.ts`.
- Site images are public only through `private.pageforge_section_asset_ids`, which feeds the publish approval check and the public image list. Any new image field must go through it.
- Next.js: never call `notFound()` in `apps/my-dev-studio/app/layout.tsx`. Return `null` from the layout lookup and let the route page call `notFound()`. Next 16 tags not-found errors as `NEXT_HTTP_ERROR_FALLBACK;404`, not `NEXT_NOT_FOUND`.
- Spacing classes are hand-written in `packages/theme/src/tokens/sizing/spacing-utilities.css`. `gap-x-lg`/`gap-y-sm` don't exist and render with no gap, so use `gap-x-(--spacing-lg)`.
- Storybook's `next/image` stand-in ignores `fill` positioning. Add `absolute inset-0 size-full` to `fill` images.
- `lucide-react` 1.x has no brand icons (Instagram, YouTube, GitHub…). Use a generic glyph next to the platform name.
- Views in `apps/my-dev-studio/views` can't import from `app/` (there's no `@/app` alias). Bind server actions in the route `page.tsx` and pass them down as props.
- Usernames: new portfolio profiles get a `cv-<uuid>` placeholder from a DB default. Check `isPlaceholderUsername()` before linking to a public URL.
- Add migrations under the owning app's `supabase/migrations` directory. Use the app-specific local database helpers in the [README](README.md#local-database-commands). Hosted migration changes require explicit approval.
- Before debugging a red test, run `git status`. Uncommitted work in `packages/ui` can break tests and typechecks.

## AI lookup guide — find relevant references

For discovery, start with one bounded search, then open the matching source. For a known document, read the linked heading and its prerequisites. Use the [docs index](docs/README.md#current-studio-workflows) for exact manual checklist reads. Example:

```sh
pnpm --silent lookup catalog "button" --package @shared/ui --limit 1 --max-tokens 1000
```

Use `symbol` to confirm an exact public export against the manifest and source. Use `docs`, `design` or `skills` for text. On `unsafe_path` for a skill symlink, run `rg -n --glob SKILL.md "<keyword>" .agents/skills`. Claude limits whole-file reads of large catalogs and `DESIGN.md`; use bounded lookup or a relevant line range. See the [lookup skill](.agents/skills/repository-lookup/SKILL.md) for cursors and budget errors.

## Product direction

For MyDevStudio or PageForge tickets and user-facing pages, read the [Studio product direction](.agents/skills/mydevstudio-product-direction/SKILL.md). For Mezatonline, use its [product baseline](apps/mezatonline/docs/project/01-PRD.md) and [design contract](apps/mezatonline/DESIGN.md). PageForge builds sites, including portfolios. Studio is the signed-in workspace at `/studio`. Notion tickets and V12 screens supply scope, content and flow. Extend existing styled compositions with semantic theme tokens. For MyDevStudio, compare light, dark and one alternate theme with the [live site](https://mydevstudio.vercel.app/).

### MyDevStudio page domains

Classify a page by its purpose and owner. Use these names across Figma, React, architecture and documentation. Keep existing URLs.

| Figma category | Directory | Page, layout and navigation | Purpose |
| --- | --- | --- | --- |
| Platform Pages | `platform` | `PlatformPage`, `PlatformLayout`, `PlatformNavigation` | MyDevStudio owns the product pages, including home, pricing, examples, templates, docs, legal and authentication. Some require sign-in. |
| Studio Pages | `studio` | `StudioPage`, `StudioLayout`, `StudioNavigation` | The authenticated workspace covers site management and builders, applications such as Calendar and Assistant, and account settings. This includes `/[username]/edit`. |
| Site Pages | `site` | `SitePage`, `SiteLayout`, `SiteNavigation` | Users create pages for their audience, including portfolios, shops, blogs and CVs. Sites can be public, private, password-protected or unpublished. |

Keep shared components and sections independent of these three domains. For example, Studio manages appointments and Site presents a calendar to visitors. Both can reuse one calendar component. Keep App and Workspace within Studio. Use one root `PageShell` for document providers and compose each domain's header, navigation and footer in its layout.

## Apps and packages

In `apps/my-dev-studio`, keep Next.js entry points in `app/`, app-only screens in `views/`, and app-specific server and API bindings in `services/<domain>/`. Pass fetched data, navigation and actions into views. Keep removed feature folders retired. Cache server-confirmed display fields with `useUserStorageSync` from `@shared/runtime/user`.

Mezatonline routes and actions live in `apps/mezatonline/app/[locale]`, and marketplace screens in `apps/mezatonline/app/views`. Import marketplace services, repositories and Supabase bindings from `@shared/mezatonline-lib`, and interface messages from `@mezatonline/i18n`.

For the remaining owners, see the [workspace map](.agents/skills/mydevstudio-development/references/workspace.md). Workspace manifests under `apps/*`, `packages/*` and `tools/*` declare ownership. Shared packages are named `@shared/<name>`. Use the [placement conventions](docs/conventions.md#where-code-goes) and [architecture](docs/architecture.md) for boundary changes.

### Services and utilities

`lib` owns domain services and repositories, internal database clients in `src/db` and Redis in `src/cache`. Group services, repositories and their tests by domain. `types` owns schemas and document models independently of config. Import `Database` and `Json` from `@shared/types/supabase`. Generic helpers belong in `utils`. Calendar integration lives in `@shared/lib/services/calendar` with bindings in Studio's calendar service.

### Local database ownership

Each app owns its Supabase config and migration history under its own `supabase/` directory. Run the app-specific [database helpers](README.md#local-database-commands) from the repository root.

### Package export paths

Use declared subpaths with at most two segments after the package name, e.g. `@shared/lib/services/profile`. Keep shared packages independent of apps. When ownership moves, update exports, dependencies and callers together. Avoid forwarding modules, sibling source imports and deep aliases.

### Reuse shared UI

Search the [component catalog](packages/ui/CATALOG.md#component-index) and confirm [public exports](packages/ui/package.json) when adding shared UI. Import from declared subpaths such as `@shared/ui/button` and `@shared/ui/card`. Keep tokens in [packages/theme](packages/theme/src/tokens/index.css). Preserve existing legacy consumers until their screens migrate. Portable UI, chat presentation, Studio editors, sections and homepage blocks belong in `ui`. Assistant workflows and PDF rendering belong in `assistant`. Keep routes, credentials and data access with their owners. For cards, read the [variant guide](DESIGN.md#card).

Catalogs are generated. Consult the owning catalog before changing exports. Update the owning template, manifest and source exports as applicable. Run `pnpm generate:catalogs` and `pnpm check:catalogs`.

### Keep feature descriptions current

Match homepage and README claims to the [feature inventory](docs/features.md), including setup requirements. Keep both `packages/i18n/src/messages/{en,tr}/home.ts` FAQs aligned with visible feature cards.

## Skills and repository checks

Edit canonical files in `.agents/{skills,agents,hooks,plans}`; Claude's directories are symlinks. Only Claude Code runs hooks configured in `.claude/settings.json`. Inspect optional editor links with `pnpm cli:skills symlink --dry-run`. See [the agent guide](.agents/README.md).

### Process skills

Use installed Superpowers skills at the matching stage: `using-superpowers` on startup, `brainstorming` for open behavior or design choices, `test-driven-development` before behavior changes and `verification-before-completion` before completion claims. Use the host's skill mechanism. For root agent-instruction audits, use `claude-md-improver` when available. Check availability before using [optional specialist skills](.agents/skills/mydevstudio-development/references/skill-map.md). Repository rules take precedence.

## Skill map

Read the matching skills for affected apps and packages. Load a linked reference only when its condition applies. For a workspace without a dedicated skill, use its manifest, catalog and nearest implementation.

### Process and authoring skills

[Create or resume a plan](.agents/skills/create-plan/SKILL.md) · [Author a skill](.agents/skills/create-skill/SKILL.md) · [Shorten a skill](.agents/skills/compact-skills/SKILL.md) · [Create a subagent](.agents/skills/create-subagent/SKILL.md) · [Session handoff](.agents/skills/compact/SKILL.md) · [Manual feature guide](.agents/skills/manual-feature-guide/SKILL.md).

### Package and app skills

- Product and design: [Business rules](.agents/skills/mydevstudio-business/SKILL.md), [Figma and Code Connect](.agents/skills/mydevstudio-design-director/SKILL.md), [Portfolio sections and PageForge blocks](.agents/skills/mydevstudio-sections/SKILL.md).
- Apps: [Workspace and CI](.agents/skills/mydevstudio-development/SKILL.md), [Next.js Studio](.agents/skills/developing-my-dev-studio-app/SKILL.md), [Storybook](.agents/skills/developing-storybook-app/SKILL.md).
- Presentation: [Shared UI](.agents/skills/developing-ui-package/SKILL.md), [Interface localization](.agents/skills/developing-i18n-package/SKILL.md), [Configuration and templates](.agents/skills/developing-config-package/SKILL.md), [PDF rendering](.agents/skills/developing-cv-package/SKILL.md).
- Services: [Persistence](.agents/skills/developing-lib-package/SKILL.md), [Authentication](.agents/skills/developing-auth-package/SKILL.md), [Assistant models and CV extraction](.agents/skills/developing-assistant-package/SKILL.md).
- Client and utilities: [Browser hooks and stores](.agents/skills/developing-runtime-package/SKILL.md), [Utilities and logging](.agents/skills/developing-utils-package/SKILL.md), [Trello](.agents/skills/developing-trello-package/SKILL.md).
- Explicit shortcuts: [Architecture](.agents/skills/repo-architecture/SKILL.md), [Implementation](.agents/skills/repo-development/SKILL.md), [UI review](.agents/skills/repo-ui/SKILL.md), [Checks](.agents/skills/repo-workflow/SKILL.md), [PR preparation](.agents/skills/repo-pr/SKILL.md), [Code review](.agents/skills/repo-review/SKILL.md).

When asked to review code, a diff or a pull request, follow [Code review](.agents/skills/repo-review/SKILL.md).

## Hard constraints

Keep identity, authorization, RLS and ownership checks server-side. App adapters supply verified identity, validated configuration, cookies and responses. Preserve owner filters, publication, origin and attempt checks, and revision guards. Private or missing profiles never fall back to another owner. Changes to persisted fields must cover types, validation, imports, saves and rendering for older documents.

Keep secrets, private data, CV content, raw prompts and request bodies out of logs and commits. Production data changes, migrations, profile publication, role or ownership changes require explicit authorization. Keep TypeScript, lint, test and security checks enforced. Edit sources of generated artifacts. See [security](SECURITY.md).

## Environment configuration

Studio binds `@shared/env` in `apps/my-dev-studio/env.ts`. Add validated settings in the owning schema and update the applicable environment example. Studio uses `packages/env/src/index.ts`. Mezatonline uses `@shared/env/mezatonline` and its app-local `.env.example`. Expose public keys via `experimental__runtimeEnv`. Preserve local env files and keep shared modules independent of app env. See [environment configuration](docs/conventions.md#environment-configuration).

## Verification gates

| Change | Targeted checks |
| --- | --- |
| Markdown or agent instructions | `pnpm check:docs`, `pnpm check:links`; add `pnpm check:skills` for skills |
| TypeScript or shared UI | Affected Vitest tests and typecheck; exercise relevant UI stories |
| Next.js routes, actions or config | Route or action tests, typecheck and affected app build |
| Database, RLS or migrations | Review authorization and ownership explicitly and record evidence |
| Navigation, publication or UI flows | Relevant fixture-backed Playwright tests |
| Exports or package boundaries | `pnpm check:exports`, `pnpm check:architecture`, affected typechecks |
| Tooling, Turbo or CI | Relevant checks and affected builds; inspect workflow changes |

### Testing

Colocate same-basename tests and stories with source (including `route.test.ts`). Put cases and lifecycle hooks inside `describe`, helpers at module scope. For Studio browser tests install Chromium with `pnpm exec playwright install chromium`, run `pnpm --filter my-dev-studio build:e2e`, then `pnpm test:e2e`. Mezatonline's unit, local DB and browser suites use [the marketplace testing guide](apps/mezatonline/docs/testing.md). Use fictional fixtures. Report local, hosted and provider verification separately. See [testing](docs/testing.md).

### Required manual feature documentation

For every new or changed feature, update its checklist and contents entry in the owning guide ([Studio](docs/testing/manual-testing.md#contents) or [Mezatonline](apps/mezatonline/docs/testing.md#manual-guides)) in the same PR. For a Notion roadmap task also update **How to test**. Record prerequisites, clickable URLs, routes, actions and expected and actual results. Use **Not run** for unexecuted steps. Follow the [manual review contract](.agents/skills/mydevstudio-development/references/manual-feature-review.md).

## Pull requests

Review the diff for scope and secrets. Update docs for changed commands, boundaries or behavior. During implementation use `pnpm check:quick` and focused tests. After a task use `pnpm verify:affected`, plus affected builds for UI, routes or runtime configuration. Confirm the affected task selection (including local changes and new workspaces); if uncertain, run full checks. Before a PR run `pnpm verify` (static checks, vulnerability audit, staged secret scan, tests, production and Storybook builds). Run `pnpm verify:full` to include maintenance checks. Verification always starts from the first step; Turbo may reuse valid task caches. Generate catalogs explicitly with `pnpm generate:catalogs` when inputs change; builds do not generate them. Report actual results, skipped checks and blockers. See the [documentation index](docs/README.md) for topic guides. CI requirements live in [Verify](.github/workflows/ci.yml), [PR quality](.github/workflows/quality-pr.yml) and the [browser workflow](.github/workflows/e2e.yml). For hosting or Storybook deployment, see [deployment policy](docs/deployments.md).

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
