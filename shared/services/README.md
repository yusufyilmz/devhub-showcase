# @mydevstudio/services

Authentication, billing, caching, rate limiting and notifications for ESM applications. Use Node.js 26 or newer. The package includes compiled JavaScript and TypeScript declarations. Import only the entry points your app needs.

```sh
npm install @mydevstudio/services
```

For example, the in-memory cache and rate limiter work without an external provider. Install the additional dependencies listed below for other integrations.

| Import | Use | Additional dependency |
| --- | --- | --- |
| `@mydevstudio/services/auth` and `/auth/handlers` | Confirmed identity, origin checks and sign-in handlers | `@supabase/supabase-js` for types |
| `@mydevstudio/services/auth/client` | Supabase browser client | `@supabase/ssr` and `@supabase/supabase-js` |
| `@mydevstudio/services/auth/server`, `/auth/middleware` and `/auth/session` | Cookie-bound clients, session refresh and verification | Supabase clients, Next.js, React and React DOM |
| `@mydevstudio/services/auth/config`, `/auth/login`, `/auth/oauth` and `/auth/providers` | Public settings, local test safeguards, OAuth origins and Google profile consent | None |
| `@mydevstudio/services/billing` | Subscription periods, metered usage and pricing validation | None |
| `@mydevstudio/services/billing/handler` | Origin and confirmed-account checks for billing requests | `@supabase/supabase-js` for types |
| `@mydevstudio/services/billing/server` | Server-only Supabase client for billing adapters | `@supabase/supabase-js` |
| `@mydevstudio/services/billing/stripe` | Sandbox pricing, checkout, portal and synchronization | `stripe` |
| `@mydevstudio/services/billing/simulated-order` | Simulated order transitions | None |
| `@mydevstudio/services/cache` | Server-side Redis cache | `@upstash/redis` |
| `@mydevstudio/services/cache/memory` | In-memory cache for a single process | None |
| `@mydevstudio/services/http` | Bounded streaming request bodies | None |
| `@mydevstudio/services/rate-limiter` | Fixed-window counter with your own store | None |
| `@mydevstudio/services/notifications` | Message schema, capabilities and URL checks | None |
| `@mydevstudio/services/notifications/client` | Browser registration and permission | None |
| `@mydevstudio/services/notifications/websocket` | Live delivery | None |
| `@mydevstudio/services/notifications/worker` | Generate a service worker | None |
| `@mydevstudio/services/notifications/server` | Server-side Web Push sender and queue | `web-push` |

Install the optional dependencies for the imports you use. Keep credentials on the server.

## Authentication

Pass validated public settings into `createClient` or `updateSession(request, settings)`. Supply `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. The legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY` works as a fallback. Keep Next.js server imports out of browser code.

```ts
import { requireConfirmedUser } from "@mydevstudio/services/auth";
import type { SupabasePublicEnv } from "@mydevstudio/services/auth/config";
import { createClient } from "@mydevstudio/services/auth/server";

export async function currentUser(settings: SupabasePublicEnv) {
  const client = await createClient(settings);
  return requireConfirmedUser(client);
}
```

Use `createAuthHandlers` from `@mydevstudio/services/auth/handlers` for password and Google sign-in. Pass a client factory, a required `allowPasswordSignIn(request, normalizedEmail)` callback, fixed local callback and redirect paths, and an optional `afterSignIn` hook for provisioning. The app owns access checks for each resource. Session refresh alone grants no access.

Limit password attempts by both normalized email and a trusted client address. Return false to use the same response as a failed password, or throw if the counter is unavailable. The handler rejects bodies over 10,000 bytes. Supabase cookies require HTTPS outside development. Bind the development server to loopback before enabling local test login.

## Billing

Use `@mydevstudio/services/billing` to evaluate a subscription period with `planAccess`, validate sandbox prices and restrict redirects to Stripe. Pass verified account and resource IDs to `runPremiumOperation`. The host validates feature names and provides a `PremiumUsage` adapter to reserve and record each attempt.

Provide `createStore` in the Stripe gateway settings. Its `BillingStore` must claim and release account leases, scope checkout writes to the lease holder and commit each event once. The host decides how subscriptions map to features and limits. For a Supabase store, `billing/server` provides a client that accepts server-only service credentials. Keep account reads and assignments on the signed-in user session.

Use `billing/handler` to check the request origin and verified user before starting a checkout or portal session. Pass `allowSession(accountId)` as the fourth argument to `billingPost` and optional messages fifth. Apply limits to the verified account and the trusted address from the request. Both checkout and portal use the account lease. The Stripe adapter expects sandbox credentials, a monthly test price, an origin, a local billing path and a stable customer key prefix. Verify the raw webhook signature and reject live events before calling `synchronize` with the same gateway. The adapter uses account leases and checkout idempotency keys.

## Redis cache

The host supplies a nonempty Upstash REST URL, token and key prefix. The client rejects missing settings before connecting. Keep credentials on the server and use a separate prefix for each application and environment.

```ts
import { RedisCacheClient } from "@mydevstudio/services/cache";

async function recordView(url: string, token: string, pageId: string) {
  const cache = new RedisCacheClient({ url, token, keyPrefix: "example:views" });
  return cache.incrementWithExpiry(pageId, 60);
}
```

The example counts views under `example:views:<pageId>`. The first increment starts a 60-second window. Later increments keep the original expiry. The window must be a positive whole number of seconds. Use a dedicated counter key so another write cannot replace its expiry.

- `set(key, value, ttl)` stores a string, number or buffer. Use a positive whole number of seconds, or omit the TTL or pass zero for a value without expiry.
- `get(key)` returns `null` on a miss. Upstash can decode JSON, so validate the returned value before using it.
- `incr(key)` increments a counter and `expire(key, seconds)` sets an expiry independently.

Provider errors propagate to the host. A best-effort cache can fetch fresh data on failure. A request limit can refuse the request.

## In-memory cache

Import `MemoryCacheClient` from `@mydevstudio/services/cache/memory` to work without Redis. Reuse one instance across requests that share a counter. Values are read as strings, and a missing or expired key returns `null`. Each instance has its own data and loses it on restart. Use Redis when multiple processes must enforce the same quota.

```ts
import { MemoryCacheClient } from "@mydevstudio/services/cache/memory";
import { RateLimiter } from "@mydevstudio/services/rate-limiter";

const limiter = new RateLimiter(new MemoryCacheClient(), 10, 60);
```

## Rate limiter

`@mydevstudio/services/rate-limiter` counts attempts in a fixed time window. Supply a store that increments the counter and sets the expiry on the first attempt atomically. The default allows ten attempts per minute.

```ts
import { RedisCacheClient } from "@mydevstudio/services/cache";
import { RateLimiter } from "@mydevstudio/services/rate-limiter";

const store = new RedisCacheClient({ url, token, keyPrefix: "example:search" });
const limiter = new RateLimiter(store, 10, 60);
await limiter.isAllowed(verifiedAccountId);
```

Use a nonempty, server-verified identifier and a distinct store or prefix for each policy. An allowed attempt resolves with no value. An excess attempt throws `Error("rate_limited")`. Provider errors and invalid counts also reject. Handle those failures separately from quota exhaustion.

The store can be any implementation of `RateLimitStore`. It must return the new positive integer count for the provided key and leave the window expiry unchanged on later attempts.

## Notifications and Web Push

Choose the entry point for each delivery path.

| Task | Entry point |
| --- | --- |
| Detect browser support and validate messages | `@mydevstudio/services/notifications` |
| Register a device or offer PWA installation | [Browser setup](#browser-setup) with `@mydevstudio/services/notifications/client` |
| Handle pushes and clicks | [Service worker](#service-worker) with `@mydevstudio/services/notifications/worker` |
| Show updates while the app is open | [Instant updates](#instant-updates) with `@mydevstudio/services/notifications/websocket` |
| Send queued pushes | [Background delivery](#background-delivery) with `@mydevstudio/services/notifications/server` |

The app owns authentication, subscription storage, scheduling and notification copy. Use the browser and server entry points separately.

## Browser setup

Serve the worker from your own origin, and provide a manifest with stable id, start_url, scope, standalone display and 192/512 icons. Register once on mount without requesting permission. Capture the install event early and dispose it on unmount.

```ts
import { NotificationClient, capturePwaInstall } from "@mydevstudio/services/notifications/client";

const install = capturePwaInstall(showInstallButton);
const notifications = new NotificationClient({
  workerUrl: "/notifications-sw.js",
  scope: "/",
  applicationServerKey: publicVapidKey,
});
await notifications.register();
// Inside a user click handler, before any network awaits:
const subscription = await notifications.enablePush();
// POST subscription to an authenticated, same-origin server endpoint.
// If saving fails, let the user retry. Keep subscriptions already used by another tab.
// Disable: revoke this account's stored device, then notifications.disablePush().
// Install button: install.install(); unmount: install.dispose().
```

Push requires HTTPS (localhost is suitable for local browser checks), explicit permission and a supported browser. iOS/iPadOS 16.4+ requires installation on the Home Screen and opening that installed app before requesting permission. Call `notificationCapabilities()` from `@mydevstudio/services/notifications` to distinguish unsupported, permission and install states. Safari on iOS uses Share → Add to Home Screen rather than a Chromium installation prompt. See [WebKit's platform guidance](https://webkit.org/blog/13878/).

## Service worker

Import `notificationWorker` from `@mydevstudio/services/notifications/worker`. Serve its output as JavaScript with `Content-Type: application/javascript`, `Cache-Control: no-cache, no-store` and a `Service-Worker-Allowed` header that covers the intended scope. Pass a cache name, title, and same-origin paths for the icon and offline fallback. The worker caches the public offline HTML fallback. Keep authenticated content, API data and pending writes out of worker caches.

Foreground display uses a worker message/acknowledgement. Receipts are written only after display succeeds, expire after 24 hours, and fall back to bounded memory when IndexedDB is unavailable. Duplicate pushes use `showNotification` with a stable tag and `renotify: false`. Foreground duplicates are suppressed. Click destinations stay within the app.

## Instant updates

```ts
import { connectNotificationSocket } from "@mydevstudio/services/notifications/websocket";

const disconnect = connectNotificationSocket({
  url: getFreshAuthenticatedSocketUrl,
  onMessage: displayInApp,
  onState: showConnectionState,
});
// Close on logout/unmount; authorization and token rotation stay with your app.
disconnect();
```

The client accepts WSS (WS on localhost only), validates messages, reconnects with backoff and a fresh URL, ignores invalid/duplicate messages and stops on disposal. Do not put a service credential in a WebSocket URL. Apps with an existing authenticated Realtime client can use it for updates and resync on reconnect.

## Background delivery

Import `createPushSender` and `deliverQueuedNotifications` from `@mydevstudio/services/notifications/server` in server code. Supply VAPID subject/public/private keys per sender and implement `DeliveryQueue` to atomically claim bounded jobs with a lease, finish only if that lease still owns the job, persist retries and disable subscriptions on 404/410. Use `validatePushSubscription` before storing a subscription. The sender also validates it at delivery and checks the provider host, path and query for FCM, Mozilla, Apple and Windows push channels. The optional host list can further restrict those providers.

Delivery defaults to 20 concurrent jobs and caps the batch at 50. Retries are bounded to three attempts. 404/410 expires a device, 429/network/5xx can retry, and other 4xx fail. The provider has an 8-second socket inactivity timeout. Use expiring leases so another run can retry if the worker stops before recording the result. Stable IDs and tags reduce duplicate alerts. Check the device to confirm display after provider acceptance.
