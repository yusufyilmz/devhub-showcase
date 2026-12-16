# Lib file map

Workspace package: `@shared/lib` in `packages/lib`. Read [the catalog](../../../../packages/lib/CATALOG.md) and `packages/lib/package.json` for the full export map. All paths below are relative to `packages/lib`.

| Area | Source | Public imports |
| --- | --- | --- |
| Service APIs | `src/services/<domain>` | Declared `@shared/lib/services/*` subpaths in the manifest |
| Persistence | `src/repositories`, `src/db` | Internal implementations behind service APIs |
| Validation and database contracts | `packages/types/src` (repository root) | `@shared/types/profile`, `@shared/types/section`, `@shared/types/supabase` |
| Rate limits | `src/services/rate-limiter` | `@shared/lib/services/rate-limits` |
| Redis client | `src/cache` | Internal cache client used by the rate-limit operations |

## Redis limits

| Helper | Source | Limits and key prefixes |
| --- | --- | --- |
| `allowCvImport(userId)` | `src/services/rate-limiter/cv-import-limit.ts` | 3/user/hour, configurable global/day (default 100); `cv-import:user:<userId>`, `cv-import:global` |
| `allowPortfolioChat(profileId, sessionId)` | `src/services/rate-limiter/portfolio-chat-limit.ts` | 10/visitor/minute, 100/portfolio/hour, 500/global/day; `mydevstudio:chat:<profileId>:<sessionId>`, `mydevstudio:chat:<profileId>`, `mydevstudio:chat:global` |
| `allowStudioAssistant(account)` | `src/services/rate-limiter/studio-assistant-limit.ts` | 10/account/hour, 100/global/day; `studio-assistant:user:<account>`, `studio-assistant:global` |
| `allowFitnessAssistant(account)` | `src/services/rate-limiter/studio-assistant-limit.ts` | Independent 10/account/hour, 100/global/day; `fitness-assistant:user:<account>`, `fitness-assistant:global` |
| `RedisCacheClient` | `src/cache/redis-cache.ts` | Default key prefix `devhub-showcase`; `get`, `set`, `expire`, `incr` |

Lua results become booleans (`1` allowed, `0` refused). The Lua constants in the helper files and the cache types/store are internal, not package exports. The general `RateLimiter.isAllowed` throws on refusal; do not substitute it for the boolean helpers without adapting the caller.

## Call sites

- Visitor limits: `packages/assistant/src/chat/visitor/main-portfolio-chat.ts` and `packages/assistant/src/chat/visitor/premium-portfolio-chat.ts`.
- CV imports: `apps/my-dev-studio/src/features/cv/cv-import.ts`.
- Studio/job assistant: `apps/my-dev-studio/src/features/assistant/studio-assistant.ts`.

## Other owners

`@shared/utils/cache` owns the service-worker cache manager. Routes own HTTP cache headers, authorization and failure responses. `@shared/runtime` owns browser fetch/debounce helpers. Neither app's env module may be imported by lib.
