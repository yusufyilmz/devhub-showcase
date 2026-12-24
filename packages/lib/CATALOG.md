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

`@internal/lib` owns shared backend services, repositories, private database clients and Studio rate-limit policies. Models, Zod schemas and generated database types live in `@internal/types`.

## Source layout

| Directory | Responsibility |
| --- | --- |
| `src/services/` | Public domain services, grouped by domain. The only layer other packages import |
| `src/repositories/` | Private persistence for profiles, workspaces, managed portfolios, notifications and PageForge |
| `src/db/` | Private Postgres connection, Supabase clients, Drizzle tables, seeds and v1 data conversion |

Repositories receive the database client or transaction they need. Services receive repositories where applicable. The shared database layer does not replace caller-scoped authenticated clients with a global session.

Services: `account/`, `calendar/`, `companion/`, `fitness/`, `jobs/`, `management/`, `meal/`, `notifications/`, `pageforge/`, `profile/`, `rate-limiter/`, `schedule/`, `task/` and `workspace/`. Portfolio services are in `pageforge/portfolio/`.

Repositories: `management/`, `notifications/`, `pageforge/`, `profile/` and `workspace/`.

Tests sit beside their implementation. There are no files at the roots of `services/` or `repositories/`.

## Public entry points

Other packages can import only the exports below. `@internal/lib` (`src/index.ts`) re-exports the fitness service. Prefer the named subpaths.

App adapters supply verified identity, cookies and configuration. Shared implementations never import an app.

### Accounts, profiles and CVs

| Export | Source | Use |
| --- | --- | --- |
| `@internal/lib/services/account-preferences` | `src/services/account/preferences.ts` | Read and write account preferences and locale |
| `@internal/lib/services/profile` | `src/services/profile/index.ts` | `ProfileService`, profile errors, ownership and published reads |
| `@internal/lib/services/published-profile` | `src/services/profile/published-profile.ts` | Public snapshot reads and username resolution |
| `@internal/lib/services/profile-history` | `src/services/profile/history.ts` | Owner-scoped saved revision reads |
| `@internal/lib/services/google-profile` | `src/services/profile/google-profile.ts` | Selected Google People fields and bounded IO |
| `@internal/lib/services/cv-library` | `src/services/profile/cv-library.ts` | Load and save CV variants |
| `@internal/lib/services/cv-import` | `src/services/profile/cv-import.ts` | Reviewed CV drafts |
| `@internal/lib/services/cv-file` | `src/services/profile/cv-file.ts` | Bounded CV upload validation |

Public profile reads use separate explicit website and CV snapshots. Canonical repository saves remain private; the existing publication argument does not publish. Username alias resolution returns no private document or account identity.

### PageForge and portfolios

| Export | Source | Use |
| --- | --- | --- |
| `@internal/lib/services/pageforge-drafts` | `src/services/pageforge/drafts.ts` | Draft sites and `PageForgePersistenceError` |
| `@internal/lib/services/pageforge-collections` | `src/services/pageforge/collections.ts` | Site collections |
| `@internal/lib/services/pageforge-domains` | `src/services/pageforge/domains.ts` | Site domains and route lookup |
| `@internal/lib/services/pageforge-releases` | `src/services/pageforge/releases.ts` | Published releases, public paths, assets and reports |
| `@internal/lib/services/section-library` | `src/services/pageforge/portfolio/section-library.ts` | Load and save the section library |
| `@internal/lib/services/managed-portfolios` | `src/services/management/index.ts` | Managed portfolio access, creation, transfer and saves |
| `@internal/lib/services/portfolio-publication` | `src/services/pageforge/portfolio/publication.ts` | Publication status and guarded changes |
| `@internal/lib/services/publication-schedule` | `src/services/pageforge/portfolio/schedule.ts` | Schedule, cancel, run and status operations |
| `@internal/lib/services/portfolio-password` | `src/services/pageforge/portfolio/password.ts` | Password hashing and signed browser grants |
| `@internal/lib/services/portfolio-access` | `src/services/pageforge/portfolio/access.ts` | Cookie-bound protected snapshot reads |
| `@internal/lib/services/portfolio-unlock` | `src/services/pageforge/portfolio/unlock.ts` | Bounded password verification and attempt limits |
| `@internal/lib/services/portfolio-resources` | `src/services/pageforge/portfolio/resources.ts` | Published resources and optional testimonials |
| `@internal/lib/services/portfolio-reviews` | `src/services/pageforge/portfolio/reviews.ts` | Review queue, moderation and referral intake |
| `@internal/lib/services/referral-category` | `src/services/pageforge/portfolio/referral-category.ts` | Referral category guard |
| `@internal/lib/services/portfolio-formatter` | `src/services/pageforge/portfolio/formatter.ts` | Portfolio row formatters |
| `@internal/lib/services/resource-manager` | `src/services/pageforge/portfolio/resource-manager.ts` | `ResourceManager` |

### Jobs

| Export | Source | Use |
| --- | --- | --- |
| `@internal/lib/services/jobs` | `src/services/jobs/index.ts` | Job discovery, listing schemas and parsing of ChatGPT and LinkedIn job data |
| `@internal/lib/services/job-inbox` | `src/services/jobs/linkedin-inbox.ts` | Queue LinkedIn alert messages |
| `@internal/lib/services/job-research` | `src/services/jobs/import-research.ts` | Import ChatGPT job research reports |
| `@internal/lib/services/job-worker` | `src/services/jobs/worker.ts` | Job discovery worker |
| `@internal/lib/services/job-workspace` | `src/services/jobs/workspace.ts` | Job workspace service |

### Workspace, calendar and planning

| Export | Source | Use |
| --- | --- | --- |
| `@internal/lib/services/workspace` | `src/services/workspace/index.ts` | Workspace service, access and saves |
| `@internal/lib/services/workspace-access` | `src/services/workspace/access.ts` | `WorkspaceAccessService` and access errors |
| `@internal/lib/services/workspace-defaults` | `src/services/workspace/defaults.ts` | Empty and fictional demo workspaces |
| `@internal/lib/services/task` | `src/services/task/index.ts` | `TaskService` and plan helpers |
| `@internal/lib/services/schedule` | `src/services/schedule/index.ts` | Schedule, agenda and task operations |
| `@internal/lib/services/scheduling` | `src/services/schedule/scheduling.ts` | `ScheduleService` |
| `@internal/lib/services/agenda` | `src/services/schedule/agenda.ts` | `AgendaService` and calendar item conversion |
| `@internal/lib/services/calendar` | `src/services/calendar/index.ts` | Calendar models, ranges and Google Calendar access |
| `@internal/lib/services/studio-calendar` | `src/services/calendar/studio-tasks.ts` | Studio calendar tasks and their changes |
| `@internal/lib/services/meal` | `src/services/meal/index.ts` | Meal, shopping and weekly planning |
| `@internal/lib/services/meal-planning` | `src/services/meal/planning.ts` | `MealPlanningService` |
| `@internal/lib/services/shopping-list` | `src/services/meal/shopping-list.ts` | `ShoppingListService` |
| `@internal/lib/services/weekly-planning` | `src/services/meal/weekly-planning.ts` | `WeeklyPlanningService` and quantity labels |

Task validation preserves earlier basic details, standalone exercise prescriptions, set history and postponed-workout details without rewriting stored JSON. Workspace writes retain owner filters, atomic transactions and revision conflict guards.

### Fitness, companion and limits

| Export | Source | Use |
| --- | --- | --- |
| `@internal/lib/services/fitness` | `src/services/fitness/index.ts` | Fitness day changes and the planning services they use |
| `@internal/lib/services/workout-draft` | `src/services/fitness/workout-draft.ts` | Workout draft targets and additions |
| `@internal/lib/services/fitness-notifications` | `src/services/notifications/index.ts` | Subscriptions, test delivery and reminder dispatch |
| `@internal/lib/services/fitness-reminders` | `src/services/notifications/reminders.ts` | Timezone and DST-aware reminder calculations |
| `@internal/lib/services/companion-progress` | `src/services/companion/index.ts` | Private feature completion |
| `@internal/lib/services/rate-limits` | `src/services/rate-limiter/limits.ts` | Studio quotas and attempt limits |

## Related packages

- Import models, schemas and workspace validation from `@internal/types`, and `Database` and `Json` from `@internal/types/supabase`.
- Private typed clients bind `@mystudio/services/auth/client` and `@mystudio/services/auth/server` to the validated host settings.
- Use `@mystudio/services/billing` for plan periods and usage reservations and `@mystudio/ui/billing` for display. Studio owns account and portfolio rules.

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

For a Redis cache, import `RedisCacheClient` from `@mystudio/services/cache` and supply the REST URL, token and key prefix. For a single fixed window, `RateLimiter` from `@mystudio/services/rate-limiter` throws when the limit is exceeded. Browser service-worker caching belongs to `@internal/utils/cache`.

## Updating this catalog

Check `package.json` exports and the owning barrel before adding an import. Public imports use at most two path segments after the package name. Update this catalog with public API changes; `pnpm check:catalogs` fails when it names an export or source file that does not exist. Use relative imports within lib; app modules and app env files must never become dependencies of this package. Test with fictional fixtures and stub Redis rather than using a live provider.
