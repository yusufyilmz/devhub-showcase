# Architecture

## When to read

Use this guide for package ownership, request boundaries and data flow. For a new file, start with [placement conventions](conventions.md#where-code-goes).

## Workspace ownership

| Owner | Responsibility |
| --- | --- |
| `apps/my-dev-studio` | Next.js routes, Studio-only views, request/session bindings in domain services |
| `apps/storybook-app` | Stories for shared UI |
| [`packages/pageforge`](../packages/pageforge/README.md#where-to-make-changes) | Site, page and section builders, template selection, previews and document operations. Only `src/editor` depends on the UI. See [PageForge placement](conventions.md#pageforge) for Studio and lib responsibilities. |
| `packages/ui`, `packages/i18n` | Reusable controls, layouts, theme tokens and foundation CSS in UI. English and Turkish interface messages in i18n. Keep authored portfolio content in the profile. |
| `packages/config`, `packages/env` | Non-text defaults and portfolio templates in config. Environment access in env. Keep credentials server-side. |
| `packages/types`, `packages/utils` | Shared validation and contracts in types. Domain-independent helpers in utils. |
| `packages/lib`, `packages/auth` | Domain operations and private persistence in lib. Identity and session integration in auth. |
| `packages/assistant` | Chat screens, companion guides, model orchestration, proposals and PDF rendering. Domain services authorize persisted changes. |
| `packages/runtime` | Browser hooks and stores. Exclude private payloads from telemetry. |
| `packages/billing`, `packages/notifications`, `packages/trello` | Billing, notification and Trello integrations respectively |
| [`tools/dev-tools`](../tools/dev-tools/README.md) | Reusable commands, checks, generators and deployment tools. Optional integrations resolve through the configured host. |
| `tools/test` | Reusable test data, test setup and mocks |
| `apps/my-dev-studio/supabase` | Studio configuration, schema and access policies |

See [placement examples](conventions.md#examples) for imports and [enforced boundaries](#enforced-workspace-boundaries) for dependency rules.

## Service and persistence boundary

Studio and its shared packages call domain operations through `@shared/lib/services/*`, such as `@shared/lib/services/profile` and `@shared/lib/services/workspace`. App adapters bind the request, session, and app configuration. Domain services validate inputs and own the operation. Implementations and tests are grouped by domain within `packages/lib/src/services` and `packages/lib/src/repositories`. Services use the private implementations in `db/`, `repositories/`, and `cache/`.

A service entry point can expose the types, schemas, and domain errors needed by its callers. Define shared contracts in `@shared/types` and re-export the relevant ones through the service when useful. [The lib export map](../packages/lib/package.json) lists supported imports, and [the services catalog](../packages/lib/CATALOG.md) lists the available operations.

`@shared/assistant` owns model calls, chat orchestration, proposal generation, and PDF rendering. Its [client entry points](../packages/assistant/README.md#integration-boundaries) compose shared chat controls and receive verified data and actions from Studio. It calls lib services for persisted data and domain operations. For example, the assistant can propose a Fitness workout and the Fitness service in lib applies it. The shared CV extraction contract lives in `@shared/types`, the provider adapter in `@shared/assistant`, and reviewed draft transforms in `@shared/lib`.

## Enforced workspace boundaries

- `pnpm check:boundaries` checks that imports stay inside their workspace or use declared package dependencies. Turbo's `shared` and `app` tags also prevent shared packages from depending on apps, including through another package. [Turbo configuration](../turbo.json)
- `pnpm check:architecture` runs `pnpm check:imports` and `pnpm check:circular`. `check:imports` checks source-level rules. Shared packages cannot import apps, `@shared/types` cannot import `@shared/config`, and only lib can import its database, repository, and cache implementations. [Dependency Cruiser configuration](../tools/configs/.dependency-cruiser.cjs)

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

Arrows mean **imports/declares a dependency on**. These views show selected internal runtime dependencies from package manifests, not every external dependency or build-tool edge. `apps/my-dev-studio` composes both groups.

### Presentation and document packages

```mermaid
flowchart TD
  App["apps/my-dev-studio"] --> UI["packages/ui"]
  App --> Assistant["packages/assistant"]
  App --> Config["packages/config"]
  App --> Runtime["packages/runtime"]
  App --> Types["packages/types"]
  App --> I18n["packages/i18n"]
  Runtime --> Types
  Assistant --> Config
  Assistant --> Types
```

PDF generation in `packages/assistant` uses profile and section contracts from `packages/types`. Studio's portfolio metadata and branding live in `apps/my-dev-studio/src/features/pageforge/portfolios/public` and use reusable SEO helpers from `packages/ui`.

### Services and authorization packages

```mermaid
flowchart TD
  App["apps/my-dev-studio"] --> Assistant["packages/assistant"]
  App --> Services["packages/lib"]
  Assistant --> Services
  Services --> Notifications["packages/notifications"]
  Services --> Auth
  App --> Auth["packages/auth"]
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
