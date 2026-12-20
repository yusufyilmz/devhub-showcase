<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

# Lib catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "ProfileService" --package @internal/lib --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

`@internal/lib` owns shared backend services, repositories, validation, domain models, database clients and Studio rate-limit policies. It uses one shared database layer. Source files are grouped by layer; services and repositories are organized into domain folders within each layer.

## Source layout

| Directory | Responsibility |
| --- | --- |
| `src/db/` | Shared Postgres connection, anonymous Supabase discovery client, Drizzle tables, seeds and v1 data conversion |
| `src/repositories/` | Profile, workspace, task, planning and portfolio resource persistence |
| `src/services/` | Profile, portfolio, scheduling, meal planning, companion progress and rate limiting |
| `src/types/` | Task, workspace and nutrition models and model defaults |
| `src/schemas/` | Zod schemas and workspace validation |

Repositories receive the database client or transaction they need. Services receive repositories where applicable. The shared database layer does not replace caller-scoped authenticated clients with a global session.

## Public entry points

Public imports use at most **two** path segments after the package name (see AGENTS.md). Existing domain entry points remain available and resolve directly into the new layers.

| Export | Path | Use |
| --- | --- | --- |
| `@internal/lib` | `src/index.ts` | Existing fitness and studio aggregate |
| `@internal/lib/db/*` | `src/db/*` | Shared clients, tables, seeds and v1 conversion |
| `@internal/lib/repositories/profile` | `src/repositories/profile/index.ts` | Supabase profile persistence |
| `@internal/lib/repositories/workspace` | `src/repositories/workspace/index.ts` | Owner-scoped workspace transactions |
| `@internal/lib/repositories/task` | `src/repositories/workspace/task.ts` | Task storage |
| `@internal/lib/repositories/planning` | `src/repositories/workspace/planning.ts` | Planning storage |
| `@internal/lib/services/profile` | `src/services/profile/index.ts` | Profile saves and profile aggregate |
| `@internal/lib/services/task` | `src/services/task/index.ts` | Task operations |
| `@internal/lib/services/rate-limits` | `src/services/rate-limiter/limits.ts` | Studio quotas and attempt limits |
| `@internal/types` | `src/types/index.ts` | Models, defaults, date helpers and existing validation exports |
| `@internal/lib/schemas` | `src/schemas/index.ts` | Validation schemas and workspace validation |
| `@internal/lib/profile` | `src/services/profile/index.ts` | Profile repository contracts, errors and services |
| `@internal/lib/published-profile` | `src/services/profile/published-profile.ts` | Public snapshot reads and username resolution |
| `@internal/lib/user-profile` | `src/services/profile/user-profile.ts` | Verified-account profile bootstrap |
| `@internal/lib/studio` | `src/services/studio/index.ts` | Portfolio persistence and resource services |
| `@internal/lib/fitness` | `src/services/fitness/index.ts` | Existing fitness aggregate |
| `@internal/lib/workspace` | `src/services/workspace/index.ts` | Workspace repositories, access and saves |
| `@internal/lib/schedule` | `src/services/schedule/index.ts` | Schedule, agenda and task operations |
| `@internal/lib/meal` | `src/services/meal/index.ts` | Meal, shopping and weekly planning |
| `@internal/lib/companion-progress` | `src/services/companion/index.ts` | Private feature completion |

Portfolio resource persistence classes retain their existing `*Service` names for callers; their implementations now live under `repositories/`.

Public profile reads use separate explicit website/CV snapshots. Canonical repository saves remain private; the existing publication argument does not publish. Username alias resolution returns no private document or account identity.

Task validation preserves earlier basic details, standalone exercise prescriptions/set history and postponed-workout details without rewriting stored JSON. Workspace writes retain owner filters, atomic transactions and revision conflict guards.

Use `@mydevstudio/services/billing` for plan periods and usage reservations and `@mydevstudio/ui/billing` for display. Studio owns account and portfolio rules.

## Shared app backends

App adapters supply verified identity, cookies and configuration. Shared implementations never import either app.

| Export | Implementation | Responsibility |
| --- | --- | --- |
| `@internal/lib/fitness-notifications` | `src/repositories/notifications/index.ts` | Owner-scoped devices, queues and delivery leases |
| `@internal/lib/fitness-notification-handlers` | `src/services/notifications/index.ts` | Subscriptions, test delivery and reminder dispatch |
| `@internal/lib/fitness-reminders` | `src/services/notifications/reminders.ts` | Timezone/DST-aware reminder calculations |
| `@internal/lib/workspace-defaults` | `src/services/workspace/defaults.ts` | Empty and fictional demo workspaces |
| `@internal/lib/managed-portfolios` | `src/services/management/index.ts` | Managed workspace access composition and saves |
| `@internal/lib/repositories/managed-portfolios` | `src/repositories/management/index.ts` | Membership checks, manager-filtered reads and inserts |
| `@internal/lib/services/portfolio-publication` | `src/services/pageforge/portfolio/publication.ts` | Publication status and guarded changes |
| `@internal/lib/services/publication-schedule` | `src/services/pageforge/portfolio/schedule.ts` | Schedule, cancel and status operations |
| `@internal/lib/profile-history` | `src/services/profile/history.ts` | Owner-scoped saved revision reads |
| `@internal/lib/services/portfolio-password` | `src/services/pageforge/portfolio/password.ts` | Password hashing and signed browser grants |
| `@internal/lib/services/portfolio-access` | `src/services/pageforge/portfolio/access.ts` | Cookie-bound protected snapshot reads |
| `@internal/lib/db/portfolio-access` | `src/db/portfolio-access.ts` | Client creation from supplied URL/key |
| `@internal/lib/services/portfolio-unlock` | `src/services/pageforge/portfolio/unlock.ts` | Bounded password verification and attempt limits |
| `@internal/lib/services/portfolio-resources` | `src/services/pageforge/portfolio/resources.ts` | Published resources and optional testimonials |
| `@internal/lib/services/portfolio-reviews` | `src/services/pageforge/portfolio/reviews.ts` | Review queue, moderation and referral intake |
| `@internal/lib/google-profile` | `src/services/profile/google-profile.ts` | Selected Google People fields and bounded IO |

Existing app API tests exercise configured adapters. Persistence, password, reminder and Google IO tests are colocated with shared implementations.

## Domain folders

Services: `profile/`, `pageforge/portfolio/`, `management/`, `workspace/`, `task/`, `schedule/`, `meal/`, `notifications/`, `companion/`, `rate-limiter/`, `fitness/`, and `studio/`.

Repositories: `profile/`, `pageforge/portfolio/`, `management/`, `workspace/`, and `notifications/`.

Each domain contains its implementation files and colocated tests. `index.ts` is the domain entry point or the implementation itself. Database code, schemas and common models remain shared under `db/`, `schemas/`, and `types/`. Package exports map existing shallow module imports directly to their owning files; there are no files at the roots of `services/` or `repositories/`.

## Validation, models and database clients

| Export | Source | Use |
| --- | --- | --- |
| `@internal/lib/profiles` | `src/schemas/profile/index.ts` | Profile, CV variant, username, proposal and context validation |
| `@internal/lib/section` | `src/schemas/section/index.ts` | Section schemas |
| `@internal/lib/section-templates` | `src/schemas/section/templates.ts` | Versioned template import/export validation |
| `@internal/lib/project-schemas` | `src/schemas/project/index.ts` | Project request validation |
| `@internal/lib/cv-import` | `src/services/profile/cv-import.ts` | Reviewed CV drafts |
| `@internal/lib/cv-file` | `src/services/profile/cv-file.ts` | Bounded CV upload validation |
| `@internal/lib/services/referral-category` | `src/services/pageforge/portfolio/referral-category.ts` | Referral category guard |
| `@internal/types` | `src/types/index.ts` | Shared domain, chat, database and resource models |

Import `Database` and `Json` through `@internal/types/supabase`. Private typed clients bind `@mydevstudio/services/auth/client` and `@mydevstudio/services/auth/server` to the validated host settings.

## Redis cache and attempt limits

Import Studio quota helpers from `@internal/lib/services/rate-limits`.

| Symbol | Source | Behavior |
| --- | --- | --- |
| `allowCvImport(userId)` | `src/services/rate-limiter/cv-import-limit.ts` | 3 attempts per user/hour plus a global daily cap; `CV_IMPORT_DAILY_LIMIT` defaults to 100 for missing, non-positive or non-integer values |
| `allowJobResearchImport(userId)` | `src/services/rate-limiter/job-research-import-limit.ts` | 20 ChatGPT report imports per account each hour and 500 per day; hosted deployments without Redis refuse the import |
| `allowPortfolioChat(profileId, sessionId)` | `src/services/rate-limiter/portfolio-chat-limit.ts` | 10 per visitor/minute, 100 per portfolio/hour, 500 global/day |
| `allowStudioAssistant(account)` | `src/services/rate-limiter/studio-assistant-limit.ts` | 10 per account/hour, 100 global/day under `studio-assistant` keys |
| `allowFitnessAssistant(account)` | `src/services/rate-limiter/studio-assistant-limit.ts` | Separate 10 per account/hour and 100 global/day under `fitness-assistant` keys |

The attempt helpers use atomic Redis Lua scripts and return booleans. They do not authorize callers. Routes bind verified identities and handle Redis failures without granting access. Server configuration is `REDIS_URL`, `REDIS_TOKEN`, and optional `CV_IMPORT_DAILY_LIMIT`.

For a Redis cache, import `RedisCacheClient` from `@mydevstudio/services/cache` and supply the REST URL, token and key prefix. For a single fixed window, `RateLimiter` from `@mydevstudio/services/rate-limiter` throws when the limit is exceeded. Browser service-worker caching belongs to `@internal/utils/cache`.

## Updating this catalog

Check `package.json` exports and the owning barrel before adding an import. Keep paths shallow and update this catalog with public API changes. Use relative imports within lib; app modules and app env files must never become dependencies of this package. Test with fictional fixtures and stub Redis rather than using a live provider.
