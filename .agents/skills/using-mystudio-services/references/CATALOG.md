<!-- Generated catalog. Edit public-packages/services/catalog.guide.md and regenerate. -->

# Services catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "requireConfirmedUser" --package @mystudio/services --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](../../../../public-packages/services/package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Keep entries inside the `service-catalog` markers. `devtools skills install using-mystudio-services` copies that block into apps that install this package from npm.

<!-- BEGIN:service-catalog -->

## Authentication

Use `@mystudio/services/auth` for `requireConfirmedUser`, `AuthAccessError`, `AuthClient` and `sameOrigin`. See the [host setup](../../../../public-packages/services/README.md#authentication).

| Entry | Responsibility |
| --- | --- |
| `@mystudio/services/auth/client` | Browser client with host settings |
| `@mystudio/services/auth/config` | Public URL and publishable or legacy anon key |
| `@mystudio/services/auth/handlers` | Google and password login, required password attempt check, callback verification, local sign-out and provisioning hook |
| `@mystudio/services/auth/login` | Opt-in local development login with loopback and origin checks |
| `@mystudio/services/auth/middleware` | Refresh the signed-in session and propagate cookies |
| `@mystudio/services/auth/oauth` | Validate the configured Google origin and build callback paths |
| `@mystudio/services/auth/providers` | Google profile permissions and one-time consent |
| `@mystudio/services/auth/server` | Request-scoped Next.js cookie client and stateless bearer client |
| `@mystudio/services/auth/session` | Read verified, confirmed sessions |

## Billing

| Entry | Responsibility |
| --- | --- |
| `@mystudio/services/billing` | Plan periods, usage reservations, safe payment destinations and pricing validation |
| `@mystudio/services/billing/handler` | Same-origin, confirmed-account billing requests with a required attempt check |
| `@mystudio/services/billing/server` | Server-only Supabase client for host billing adapters |
| `@mystudio/services/billing/stripe` | Sandbox Stripe gateway, pricing, checkout, portal, leases and synchronization |
| `@mystudio/services/billing/simulated-order` | Simulated payment validation, order transitions and idempotent retries |

The host supplies a `BillingStore`, verified identities, feature rules and limits. [Studio](../../../../apps/devstudio/src/features/billing) connects these to the [billing controls](../../../../public-packages/ui/src/displays/billing).

## HTTP bodies

Use `readBoundedBody(request, limit)` from `@mystudio/services/http` to read unmodified bytes up to the supplied byte limit. An oversized request returns `null`.

## Redis cache

Import from `@mystudio/services/cache` on the server. The host supplies the settings and handles provider failures.

| Export | Purpose |
| --- | --- |
| `RedisCacheClient` | Prefixes Redis keys and runs `incrementWithExpiry` in one script so only the first increment starts the window |
| `RedisCacheOptions` | Required Upstash REST `url`, `token` and `keyPrefix` |
| `CacheClient` | Contract for `get`, `set`, `incr`, `expire` and `incrementWithExpiry` |
| `CacheValue` | String, number or buffer accepted by `set` |

## In-memory cache

`@mystudio/services/cache/memory` exports `MemoryCacheClient` without loading Upstash. Each instance supports the same cache and fixed-window counter operations in one process. See the [usage example](../../../../public-packages/services/README.md#in-memory-cache).

## Rate limiter

Use `@mystudio/services/rate-limiter` for a single fixed window. `RateLimiter` accepts a `RateLimitStore`, an attempt limit and a window in seconds. See the [usage example](../../../../public-packages/services/README.md). Studio's multi-counter policies remain in `@internal/lib/services/rate-limits`.

## Browser storage and user state

| Entry | Responsibility |
| --- | --- |
| `@mystudio/services/storage` | `localStorageBase`, `sessionStorageBase`, `versionedStorage` and `createAccountPreferenceSession` |
| `@mystudio/services/user` | `createUserStore`: an app's display cache of the signed-in user and its sync hook |

See the [usage example](../../../../public-packages/services/README.md#browser-storage-and-user-state).

## Notifications

| Entry | Responsibility |
| --- | --- |
| `@mystudio/services/notifications` | Validated message shape, same-origin URL guard, browser capability detection and stable message IDs |
| `@mystudio/services/notifications/client` | NotificationClient: explicit permission, worker registration, push subscription/unsubscription and foreground display; capturePwaInstall |
| `@mystudio/services/notifications/websocket` | Backend-independent authenticated WebSocket client, reconnect/backoff, bounded message validation and duplicate filtering |
| `@mystudio/services/notifications/server` | Server-only VAPID sender, restricted push endpoint validation, subscription fingerprint and lease-aware delivery queue contract |
| `@mystudio/services/notifications/worker` | Generates a service worker for visible push, safe click navigation, receipt-based foreground deduplication and public offline fallback |

Notification imports work without React, Supabase or a database client. Apps own authorization, persistence, scheduling and their manifest. The companion `@mystudio/ui/socials/notification-preferences` accepts presentation props and callbacks; it does not choose an API or store subscriptions.

<!-- END:service-catalog -->
