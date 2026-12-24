# Architecture

## When to read

Use this guide for package ownership, request boundaries and data flow. For a new file, start with [placement conventions](conventions.md#where-code-goes).

## Workspace ownership

| Owner | Responsibility |
| --- | --- |
| `apps/devstudio` | Next.js routes, Studio-only views, request/session bindings in domain services |
| `apps/storybook-app` | Stories for shared UI |
| [`packages/pageforge`](../packages/pageforge/README.md#where-to-make-changes) | Site, page and section builders, template selection, previews and document operations. Only `src/editor` depends on the UI. See [PageForge placement](conventions.md#pageforge) for Studio and lib responsibilities. |
| `packages/config/src/i18n` | English and Turkish interface messages. Keep authored portfolio content in the profile. |
| `packages/config` | Non-text defaults and portfolio templates in config. Read validated settings through `@internal/config/env`. Keep credentials server-side. |
| `packages/types`, `packages/utils` | Shared validation and contracts in types. Domain-independent helpers in utils. |
| `packages/lib` | Domain operations, private persistence and Studio rate-limit policies |
| [`public-packages/services`](../public-packages/services/README.md) | Authentication, billing, Redis cache, fixed-window rate limiting, notifications, browser storage and the signed-in user cache in one package with separate entry points |
| `packages/assistant` | Chat screens, companion guides, model orchestration, proposals and PDF rendering. Domain services authorize persisted changes. |
| `packages/runtime` | MyStudio browser state with no single owner: theme, storage key names, account preferences and shared Studio contexts. Exclude private payloads from telemetry. |
| `packages/trello` | Board integration |
| [`public-packages/devtools`](../public-packages/devtools/README.md) | Reusable commands, generators, deployment tools and [TypeScript, Biome, tsdown and check presets](../public-packages/devtools/README.md#shared-presets). The [Studio tools](../public-packages/devtools/README.md#studio-tools) stay out of the npm build. [Design snapshots](../public-packages/devtools/mystudio/configs/ui-effects) live with Studio’s check settings. |
| [`public-packages/ui`](../public-packages/ui/README.md) | Reusable controls, layouts, theme tokens and foundation CSS. Import through the [`@mystudio/ui` subpaths](../public-packages/ui/package.json). |
| [`public-packages/devtools/vitest`](../public-packages/devtools/vitest/README.md) | Reusable test data, test setup and mocks |
| `apps/devstudio/supabase` | Studio configuration, schema and access policies |

See [placement examples](conventions.md#examples) for imports and [enforced boundaries](#enforced-workspace-boundaries) for dependency rules.

## Service and persistence boundary

Studio and its internal packages call domain operations through `@internal/lib/services/*`, such as `@internal/lib/services/profile` and `@internal/lib/services/workspace`. App adapters bind the request, session, and app configuration. Domain services validate inputs and own the operation. Implementations and tests are grouped by domain within `packages/lib/src/services` and `packages/lib/src/repositories`. Services use private implementations in `db/` and `repositories/`. The host supplies validated settings to `@mystudio/services` for auth, billing, Redis and notifications. Studio supplies the session client for billing reads, service credentials for usage and webhook writes, and the Stripe return path. The [Studio billing feature](../apps/devstudio/src/features/billing) owns plan rules, assignment and database queries. It supplies labels, usage values and callbacks to `@mystudio/ui/billing`.

A service entry point can expose the types, schemas, and domain errors needed by its callers. Define shared contracts in `@internal/types` and re-export the relevant ones through the service when useful. [The lib export map](../packages/lib/package.json) lists supported imports, and [the services catalog](../packages/lib/CATALOG.md) lists the available operations.

`@internal/assistant` owns model calls, chat orchestration, proposal generation, and PDF rendering. Its [client entry points](../packages/assistant/README.md#integration-boundaries) compose shared chat controls and receive verified data and actions from Studio. It calls lib services for persisted data and domain operations. For example, the assistant can propose a Fitness workout and the Fitness service in lib applies it. The shared CV extraction contract lives in `@internal/types`, the provider adapter in `@internal/assistant`, and reviewed draft transforms in `@internal/lib`.

## Enforced workspace boundaries

Only the `@mystudio/*` workspaces in `public-packages/` publish to npm. The repository root, applications in `apps/` and internal libraries in `packages/` have `"private": true`. The `pnpm create-package` generator creates a private library by default.

- `pnpm check:boundaries` checks that imports stay inside their workspace or use declared dependencies. [Turbo’s rules](../turbo.json) prevent packages tagged `public` from depending on `private` or `app` workspaces, even indirectly. Internal libraries carry the `private` tag and cannot depend on apps. Each app has both `private` and `app` tags.
- `pnpm check:architecture` runs `pnpm check:boundaries`, `pnpm check:imports` and `pnpm check:circular`. The [Studio import rules](../public-packages/devtools/mystudio/configs/.dependency-cruiser.cjs) extend the [shared rules](../public-packages/devtools/checks/configs/.dependency-cruiser.cjs). Public packages are independent of one another, `@internal/types` cannot import `@internal/config`, and only lib can import its database and repository implementations.
- Biome rejects imports from `@internal/*` and app code throughout `public-packages/`, including stories and tests. Dependency Cruiser also checks resolved paths into `packages/` and `apps/`.

See [dependency conventions](conventions.md#tooling-and-dependencies) for declarations, test fixtures, and import examples.

## System context

Solid arrows show current runtime interactions. External integrations are optional; the Pino log stream is available without a hosted collector. Sentry is deliberately absent because it is not installed.

```mermaid
flowchart TD
  Browser["Visitor or owner browser"] --> Web["Next.js web application"]
  Browser --> Media["Public images and opt-in embeds"]
  Web --> Auth["Supabase Auth"]
  Auth --> Google["Google identity provider"]
  Web --> Data["Supabase data API and RLS"]
  Web --> Redis["Redis rate-limit counters"]
  Web --> AI["OpenAI chat and extraction"]
  Web --> Logs["Pino server logs"]
```

The browser owns display/interaction, but the server and database enforce access. Google proves identity through Supabase; it does not grant portfolio ownership. User-supplied media is fetched by the visitor, not the application server. OpenAI receives only the input permitted by the corresponding chat/import boundary.

## Package dependency diagrams

Arrows mean **imports/declares a dependency on**. These views show selected internal runtime dependencies from package manifests, not every external dependency or build-tool edge. `apps/devstudio` composes both groups.

### Presentation and document packages

```mermaid
flowchart TD
  App["apps/devstudio"] --> UI["public-packages/ui"]
  App --> Assistant["packages/assistant"]
  App --> Config["packages/config"]
  App --> Runtime["packages/runtime"]
  App --> Types["packages/types"]
  Runtime --> Types
  Assistant --> Config
  Assistant --> Types
```

PDF generation in `packages/assistant` uses profile and section contracts from `packages/types`. Studio's portfolio metadata and branding live in `apps/devstudio/src/features/pageforge/portfolios/public` and use reusable SEO helpers from `public-packages/ui`.

### Services and authorization packages

```mermaid
flowchart TD
  App["apps/devstudio"] --> Assistant["packages/assistant"]
  App --> Services["packages/lib"]
  Assistant --> Services
  Services --> Shared["public-packages/services"]
  App --> Shared
  App --> Billing["features/billing"]
  Billing --> Shared
  Billing --> UI["public-packages/ui/billing"]
  Assistant --> Config["packages/config"]
  Services --> Config
  Services --> Types["packages/types"]
```

Authentication establishes identity. App guards, domain services, and RLS enforce access to resources. See [observability](observability.md) for logging boundaries.

## Studio preferences and Job Hunter

The Studio account preferences route binds a verified account to appearance and companion settings. Published portfolio appearance stays in the saved profile and follows the publication flow.

The private Job Hunter page and API bind the signed-in workspace to job searches, matches and application records. Listing normalization and LinkedIn email parsing live in `packages/lib/src/services/jobs`. The scheduled worker and inbound email relay use dedicated routes and server configuration. Follow the [Job Hunter](testing/manual-testing.md#job-hunter) and [LinkedIn alerts](testing/manual-testing.md#linkedin-job-alerts) guides for prerequisites and verification.

## Profile save flow

```mermaid
flowchart TD
  Draft["Owner edits local draft"] --> Save["Save request with revision"]
  Save --> Guard{"Origin and confirmed identity valid?"}
  Guard -->|No| Deny["Reject request"]
  Guard -->|Yes| Access{"Caller authorized for profile?"}
  Access -->|No| Deny
  Access -->|Yes| Valid{"Document valid?"}
  Valid -->|No| Correct["Return validation errors"]
  Correct --> Draft
  Valid -->|Yes| Write["Repository write with RLS and revision"]
  Write --> Result{"Write result"}
  Result -->|Stale revision| Conflict["Keep draft and resolve conflict"]
  Result -->|Failure| Retry["Keep draft and show error"]
  Result -->|Success| Snapshot["Return new saved revision"]
  Snapshot --> DraftSaved["Private working revision saved"]
  DraftSaved -->|Confirmed publication| Published["Update published snapshot"]
```

Saving leaves the current public snapshot in place. Publication requires a separate authorized action. On a revision conflict, keep the draft until the owner resolves it.

## Public page and PDF read sequence

```mermaid
sequenceDiagram
  participant Visitor
  participant Route as Public route
  participant Repo as Profile repository
  participant DB as Supabase and RLS
  participant Renderer as Page or PDF renderer
  Visitor->>Route: Request username or PDF
  Route->>Repo: Read public username snapshot
  Repo->>DB: Query with publication restrictions
  DB-->>Repo: Published row or no accessible row
  Repo-->>Route: Valid snapshot or unavailable
  alt Missing or private named profile
    Route-->>Visitor: 404 without another profile fallback
  else Published profile
    Route->>Renderer: Canonical profile and output settings
    Renderer-->>Route: HTML or PDF
    Route-->>Visitor: Public response
  end
```

Authenticated private downloads use separate guarded routes. The main-profile fallback is explicit compatibility behavior, not a fallback for arbitrary usernames. Portfolio-only section settings and PDF inclusion remain independent.

## CI and release flow

[CI Verify](../.github/workflows/ci.yml) requires successful unit, workspace build and Storybook build jobs. Quality and browser results report separately. Eligible main-branch changes can then deploy Studio. See [CI jobs](testing.md#parallel-ci-jobs) for browser artifacts and [deployments](deployments.md) for release workflows. Database migrations and provider setup are separate operations.

## Routes and trust boundaries

| Route family | Responsibility |
| --- | --- |
| `/` | Platform homepage |
| `/{username}`, `/{username}/cv.pdf` | Published profile and PDF |
| `/{username}/edit`, `/studio` | Authenticated personal studio and entry point |
| `/{username}/edit` actions, `/api/cv` | Authorized draft save and private CV download |
| `/studio/portfolios` actions | Restricted managed-portfolio operations |
| `/{username}/edit` CV import action | Authenticated, limited CV extraction |
| `/auth/callback` | Authentication callback |
| `/portfolios/{id}`, `/portfolios/examples/{slug}` | Compatibility routes and public examples (`/p/*` redirects) |
| `/cv.pdf` | Original main portfolio PDF |

Consult the actual route files for individual methods and response contracts. Database ownership and publication checks remain necessary even if the UI hides an action.

Managed portfolios are a separate administrator flow. Transfer requires explicit action, validated access and revision checks; it must not replace an edited or published recipient profile. See [managed portfolios](dev-studio/managed-portfolios.md).

## Rendering and runtime

Server components and handlers load permitted data. Client components own interactive state and editor controls. Keep client boundaries narrow and avoid importing server credentials or repositories into shared browser code.

PDFs are generated from normalized profile data by the shared assistant package using its CV template. Treat profile strings as data. Preserve the independent portfolio/PDF settings and visibility rules.

Owner knowledge stays private. Visitor chat uses the published public projection. The main portfolio has its own configuration. Named portfolios also require an eligible owner, active entitlement, assignment and opt-in. See [AI knowledge](dev-studio/portfolio-ai-foundation.md) and [premium chat access](dev-studio/premium-portfolio-chat.md#request-boundaries).

AI chat uses OpenAI with Redis rate limiting. CV extraction additionally has per-user and global limits. Missing optional services should produce the supported unavailable/fallback behavior without preventing a credential-free build.

## Persistence and security

Supabase is the database/auth integration; Prisma is not used. RLS complements server authorization. Installation, tests and builds do not apply production migrations. Revalidate historical deployment notes before provisioning or migrating an environment.

See [features](features.md) for user-visible behavior and [shared packages](reference/shared-packages.md) for reuse in another app.

See [security policy](../SECURITY.md), [personal workspaces](/docs/dev-studio/multiuser-cvs.md) and the [portfolio table RLS review](reference/portfolio-table-rls-review.md). Browser fixtures do not prove real OAuth or production RLS behavior.

## Change strategy

Prefer a vertical change across the existing type, validator, repository, adapter and renderer instead of introducing a parallel data model. Preserve earlier documents, absent-field defaults and established package exports. New dependencies require catalog and lockfile changes together. Use [testing](testing.md) to verify the affected boundary and [observability](observability.md) to define useful, non-sensitive failure signals.
