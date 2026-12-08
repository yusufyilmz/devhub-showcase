# Engineering conventions

## When to read

Read this before adding a file, a dependency, a TypeScript module, a React component, or a validation boundary. It covers where MyDevStudio code lives, Node and pnpm versions, Biome, package exports, and how untrusted input is checked. Use [AGENTS.md](../AGENTS.md) for agent workflow, [architecture](architecture.md) for package trust boundaries, and [testing](testing.md) for verification.

## Where code goes

These rules apply to `apps/my-dev-studio` (package name `my-dev-studio`). Stop at the first match. Package trust boundaries stay in [architecture](architecture.md).

```mermaid
flowchart TD
  start[What are you adding?]
  start --> route{Does Next.js need a URL, metadata file, or HTTP entry?}
  route -->|Yes| app["apps/my-dev-studio/app"]
  route -->|No| view{Is it a screen used only by MyDevStudio?}
  view -->|Yes| views["apps/my-dev-studio/views"]
  view -->|No| binding{Does it call or combine services for this app?}
  binding -->|Yes| services["apps/my-dev-studio/services"]
  binding -->|No| reusable{Who else can use it?}
  reusable -->|Reusable UI| ui["packages/ui"]
  reusable -->|Reusable service| lib["packages/lib"]
  reusable -->|Generic helper| utils["packages/utils"]
  reusable -->|Shared settings or non-text constants| config["packages/config"]
  reusable -->|Product text shown in HTML| i18n["packages/i18n"]
  reusable -->|Shared contracts and validation| types["packages/types"]
  reusable -->|Sign-in or session helper| auth["packages/auth"]
  reusable -->|Browser hook or client store| runtime["packages/runtime"]
  reusable -->|Chat, companion, or CV| assistant["packages/assistant"]
```

### `app/` — routes only

`apps/my-dev-studio/app` is the App Router tree. A file belongs here when Next.js has to see it as a URL, a metadata file, or an HTTP entry.

Keep these files, and the route-group or dynamic folders that hold them:

| File | Role |
| --- | --- |
| `page.tsx` | Server entry for one URL |
| `route.ts`, `route.tsx` | HTTP handler |
| `actions.ts` | Server actions for that route |
| `layout.tsx`, `template.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `default.tsx` | Page variants |
| `sitemap.ts`, `robots.ts`, icons, Open Graph images | Route metadata |

A route file stays thin. It reads params, calls `services/`, and renders a view from `views/` or a shared package. Request parsing and status codes can stay in `route.ts`. Screen markup, domain workflows, cookie wiring, and reusable helpers stay out of `app/`.

Colocate `page.test.tsx`, `route.test.ts`, and `actions.test.ts` with the route file.

This app has no `lib` folder. There is no `apps/web` package. Do not add a new `features/` tree. The removed home, reviews, portfolio, platform, and chat feature folders stay removed. Their bindings live in `services/<domain>`.

### Prefer Server Actions for app mutations

Use a colocated `actions.ts` for form submissions and other mutations from the UI whenever the operation can use Next.js Server Actions. Pass the action to the view and keep authorization, validation, and persistence in the app service it calls. Retire the corresponding write handler and update its callers and tests when all consumers use the action.

Load initial page data directly in Server Components. Where practical, return the updated data with the action result or revalidate the affected view to avoid a second browser request. Use Route Handlers when callers need a stable HTTP URL or request and response behavior such as webhooks, OAuth callbacks, scheduled jobs, streaming, cancellable processing, downloads, or independent client reads.

### `views/` — Studio-only screens

`apps/my-dev-studio/views` holds page and view components that exist for MyDevStudio. Group them by domain, for example `views/home`, `views/published`, and `views/user`.

A view receives already loaded data, links, and callbacks. The route, or a module in `services/`, loads that data. Import controls from `@shared/ui/{folder}`. Colocate `*.test.tsx` and `*.stories.tsx` with the view.

A screen that another app or a portable Storybook surface would reuse belongs in `packages/ui`, not here.

### `packages/ui` — reusable interface

Reusable components, views, sections, layouts, theme tokens, and global CSS live in `packages/ui` (`@shared/ui`). Check [packages/ui/CATALOG.md](../packages/ui/CATALOG.md) before adding markup. Import a control as `@shared/ui/{folder}`.

Auth, database access, and route handlers stay out of this package. Chat, companion, assistant workflows, and CV rendering stay in `packages/assistant` (`@shared/assistant`). A composition shared across apps stays there. A composition only MyDevStudio renders stays in `views/`.

### `services/` — app use of services

`apps/my-dev-studio/services` holds this app's use of a service, and combinations of services. That includes API functions, server functions, and the wiring that binds a shared service to this app's session, cookies, environment, and navigation.

Group modules by domain (`services/portfolio`, `services/admin`, `services/jobs`, `services/management`). Name the file for what it exports, such as `get-profile.ts`. Routes import these modules. Colocate the test with the module.

A workflow that another app or a shared package would call belongs in `packages/lib`. A file that only re-exports a shared package does not belong here.

Workspace auth and managed-portfolio access live in `services/admin` and `services/management`. Billing, jobs, calendar, publication, profile history, CV, chat, review, account, site, and home bindings live in the matching `services/<domain>` folder.

### Package source layout

Choose the `src` layout from how many product areas the package owns.

A package for one area, such as `@shared/trello`, uses role folders directly under `src`.

| Folder         | What belongs there                 |
| -------------- | ---------------------------------- |
| `components/`  | Screens and controls               |
| `services/`    | Provider calls and workflows       |
| `middlewares/` | Custom Middlewares                 |
| `providers/`   | Custom Providers                   |
| `hooks/`       | Browser state for that area        |
| `utils/`       | Helpers with no screen or provider |
| `schemas/`     | Types and validators               |

Organize packages that cover multiple areas by feature. For example, `@shared/assistant` groups code under `chat/`, `cv/`, `fitness/`, and `studio/`. Add role folders within a feature when it needs them. Lib groups domains inside the service and persistence layers described below.

Keep a test next to the file it covers. Export through the package entry points. Do not import an app from a shared package.

### Package entry points

Use `src/index.ts` for the package root and an `index.ts` in each public module folder. For packages organized around these folder entry points, use this export map in `package.json`:

```json
{
  "exports": {
    ".": "./src/index.ts",
    "./*": "./src/*/index.ts"
  }
}
```

For example, export `googleAuthOrigin` from `packages/auth/src/oauth/index.ts` so consumers can import it through the public module path:

```ts
import { googleAuthOrigin } from "@shared/auth/oauth";
```

Use shallow module paths and export only the symbols callers need. Keep browser, server, and middleware entry points separate so browser imports do not pull in server modules.

### `packages/lib` — reusable services

Reusable services, repositories, validation, typed database clients, and the Redis cache live in `packages/lib` (`@shared/lib`).

Put domain operations and their tests under `src/services/<domain>`. Keep persistence implementation in `src/db/`, `src/repositories/<domain>`, and `src/cache/`. Apps and shared packages use the declared `@shared/lib/services/<domain>` exports. Use `@shared/auth` for cookie and session binding and `@shared/types` for `Database`, `Json`, and row types.

Define common input and result contracts in `@shared/types`. A service can re-export the types, schemas, and domain errors that callers use with its operations. Keep repository interfaces, client factories, tables, and query helpers private to lib. See the [service and persistence boundary](architecture.md#service-and-persistence-boundary).

### `packages/utils` — reusable helpers

Generic functions with no portfolio, publication, or billing rules live in `packages/utils` (`@shared/utils`): logging, URL and date helpers, and other shared utilities. Portfolio and CV locale definitions live in `packages/types/src/portfolio/languages.ts`.

### Other shared homes

| Need | Location |
| --- | --- |
| Shared configuration, defaults, non-text constants, and portfolio templates | `packages/config` (`@shared/config`) |
| Product-owned text rendered in HTML, locale selection, and message formatting | `packages/i18n` (`@shared/i18n`) |
| Shared contracts, schemas, portfolio themes, and section metadata | `packages/types` (`@shared/types`) |
| Sign-in and session helpers | `packages/auth` (`@shared/auth`) |
| Browser hooks and client stores | `packages/runtime` (`@shared/runtime`) |
| Assistant, chat, companion, and CV rendering | `packages/assistant` (`@shared/assistant`) |
| Web push delivery | `packages/notifications` (`@shared/notifications`) |
| Trello board UI | `packages/trello` (`@shared/trello`) |
| Storybook for `@shared/ui` | `apps/storybook-app` |

Shared packages do not import `apps/my-dev-studio` or that app's env module. The app imports the package and passes verified identity, cookies, and configuration in.

### Interface text

Add matching keys under `packages/i18n/src/messages/en/` and `packages/i18n/src/messages/tr/` for product-owned text rendered in HTML. This includes headings, labels, buttons, help text, validation errors, empty states, toasts, and accessible names. Load messages for the active locale with `getMessages` on the server or `useMessages` in React. Use named placeholders for dynamic values so each language can order the words naturally. User-authored profile and site content stays in the source document.

Keep stable IDs, defaults, and numeric limits in their owning modules. Shared application constants belong in `@shared/config`. Values that define a schema's accepted input live with the contract in `@shared/types`. Localized labels for those values belong in the message catalogs.

### Examples

| You are adding | Put it in |
| --- | --- |
| The `/studio/jobs` URL | `app/studio/jobs/page.tsx` |
| The jobs HTTP handler | `app/api/jobs/route.ts` |
| Server actions for that route | `app/studio/jobs/actions.ts`, or the route folder's `actions.ts` |
| Jobs screen markup used only by MyDevStudio | `views/jobs/` |
| A button, section, or layout used in more than one app | `packages/ui` |
| Loading the signed-in owner's jobs for this app | `services/jobs/` |
| Normalizing a job listing for every caller | `packages/lib` |
| A date or URL helper with no domain rules | `packages/utils` |
| A profile model or runtime schema shared across packages | `packages/types` |
| A shared feature default or non-text constant | `packages/config` |
| An FAQ answer, button label, or page error message | Matching English and Turkish catalogs in `packages/i18n` |

## Tooling and dependencies

- Follow the Node engine and exact pnpm version in root `package.json`.
- Install with `pnpm install --frozen-lockfile`; keep one pnpm lockfile.
- Declare each dependency in the manifest of the package that imports it. Use `catalog:` for external versions managed in [pnpm-workspace.yaml](../pnpm-workspace.yaml), and use `workspace:*` for internal packages. Put test-only imports in `devDependencies`.
- Import another workspace through its public export map. Keep TypeScript path aliases within their owning workspace. For example, import `@shared/types/workspace` for a workspace contract and `@shared/test-fixtures/page-profile` for shared test data.
- Change the catalog, affected manifests and generated lockfile together.
- Use Biome for formatting, lint and import assistance. Do not add competing formatter/linter configuration or weaken complexity limits max: 15 line.
- Never hand-edit generated Next.js files or commit build output, reports, credentials or private exports.

### Shared test and tooling code

Colocate package-specific test and Storybook helpers with the code they exercise. Put data used in multiple workspaces in `@shared/test-fixtures`. Use `@shared/test` for harness setup and mocks. A UI story can use UI-owned helpers without introducing a dependency from UI into the test harness.

Library packages import build defaults from `@shared/tsdown-config`. Repository commands live in `@shared/cli`, which can depend on application-facing shared packages. Figma templates live under `code-connect/templates/` and are checked with their [Code Connect configuration](../figma.config.json).

Run `pnpm check:boundaries` and `pnpm check:architecture` when you change an export, move a file across workspaces, or change a package dependency. See [what each check enforces](architecture.md#enforced-workspace-boundaries).

## TypeScript and modules

Use the existing strict TypeScript configuration. Prefer explicit domain types and validated boundaries over assertions and `any`. Accept untrusted external data as unknown and validate it before use. Keep functions focused and reuse domain helpers instead of duplicating validation across routes.

Follow adjacent file naming and module structure. Export through package entry points; avoid reaching into another package's private implementation. Preserve useful server/browser boundaries and avoid circular dependencies.

## React and presentation

Keep server-side data access behind domain services and use app adapters to bind the request context. Add client boundaries only for browser interaction, hooks and state. Portable components must not depend on private data access, route-specific assumptions or authentication providers.

Reuse existing primitives, theme tokens, localization resources and section renderer/editor contracts. Preserve existing defaults and reduced-motion behavior. Use semantic controls, accessible names and visible focus. Handle loading, empty, error and mobile states deliberately.

Keep portfolio language/theme settings independent from PDF settings where the product provides separate choices.

## Domain changes and persistence

A new saved property needs its type, validator, import/save handling, default and renderer updated together. Preserve older documents when a field is absent. Validate URLs and other externally supplied values before rendering or using them.

Choose records from authenticated authority on the server. Never trust payload owner IDs, usernames or editable identity metadata to grant access. Keep publication explicit. Respect revision conflicts instead of silently overwriting newer work.

Database migrations are reviewed changes, not build side effects. Do not reintroduce Prisma or a second persistence path. Consult [SECURITY.md](../SECURITY.md) before changing ownership, publication, policies or transfer behavior.

## Environment configuration

Each app owns a T3/Zod module: `apps/my-dev-studio/env.ts`. Import the matching module in app runtime code instead of reading `process.env` directly. Use relative imports unless the app's TypeScript configuration explicitly supports the alias.

Add settings to the appropriate `server` or `client` schema and the app's `.env.example` together. Public settings also need explicit `process.env.NEXT_PUBLIC_*` entries in `experimental__runtimeEnv` so Next.js can bundle them. Only intentionally public values belong in `client`; credentials stay in `server`.

Copy examples into each app's `.env.local` for local credentials. Never overwrite existing local env files or copy real credentials into examples, logs, or documentation. Next.js loads env files; standalone scripts must load their environment explicitly.

Optional integrations remain optional. Empty strings normalize to `undefined`; flags and numeric limits remain strings. Preserve feature availability checks and existing fallback values. Validation occurs when the module is imported; do not claim explicit build-time validation unless it is wired into the build configuration.

Shared packages must not import either app's env module. Existing package-level env access and standalone tooling have separate lifecycles; migrate them deliberately through package-owned schemas or injected configuration. Tests that vary configuration should mock the app env boundary; keep schema validation tests against the real module. See [environment module verification](testing/manual-testing.md#environment-modules).

## Errors and observability

Return actionable but non-sensitive failures. Expected validation errors, authorization denials and stale-revision conflicts are different from unexpected service failures. Handle errors at the boundary that can add useful context; avoid recording the same exception repeatedly.

Use existing Pino entry points for server logging and the field conventions in [observability](observability.md). Do not log request bodies, tokens, CV content or raw provider errors. A monitoring outage must not break a user operation.

## Tests, commits and documentation

Test behavior, especially denied access and earlier defaults. Keep test accounts and fixtures synthetic. Run the checks appropriate to the change and disclose anything blocked.

Prefer small commits with descriptive titles such as `docs: explain profile publication boundaries`. PRs explain the problem, resulting behavior, compatibility, verification and remaining setup. Update documentation with the behavior it describes and link to authoritative configuration rather than duplicating version lists that drift.
