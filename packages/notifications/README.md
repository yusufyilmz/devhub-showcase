# @shared/notifications

Reusable WebSocket updates, Web Notifications, Web Push and PWA installation helpers. Apps own authentication, subscription storage, scheduling and notification copy. Run `pnpm --filter @shared/notifications build` to produce browser and server bundles. See the [package catalog](CATALOG.md) for exports.

## Browser setup

Add `@shared/notifications: workspace:*` to the consuming app. Serve the worker from your own origin, and provide a manifest with stable id, start_url, scope, standalone display and 192/512 icons. Register once on mount without requesting permission. Capture the install event early and dispose it on unmount.

```ts
import { NotificationClient, capturePwaInstall } from "@shared/notifications/client";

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

Push requires HTTPS (localhost is suitable for local browser checks), explicit permission and a supported browser. iOS/iPadOS 16.4+ requires installation on the Home Screen and opening that installed app before requesting permission. Call `notificationCapabilities()` from `@shared/notifications` to distinguish unsupported, permission and install states. Safari on iOS uses Share → Add to Home Screen rather than a Chromium installation prompt. See [WebKit's platform guidance](https://webkit.org/blog/13878/).

## Service worker

Import `notificationWorker` from `@shared/notifications/worker`. Serve its output as JavaScript with `Content-Type: application/javascript`, `Cache-Control: no-cache, no-store` and a `Service-Worker-Allowed` header that covers the intended scope. Pass a cache name, title, and same-origin paths for the icon and offline fallback. The worker caches the public offline HTML fallback. Keep authenticated content, API data and pending writes out of worker caches.

Foreground display uses a worker message/acknowledgement. Receipts are written only after display succeeds, expire after 24 hours, and fall back to bounded memory when IndexedDB is unavailable. Duplicate pushes use `showNotification` with a stable tag and `renotify: false`. Foreground duplicates are suppressed. Click destinations stay within the app.

## Instant updates

```ts
import { connectNotificationSocket } from "@shared/notifications/websocket";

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

Import `createPushSender` and `deliverQueuedNotifications` from `@shared/notifications/server` in server code. Supply VAPID subject/public/private keys per sender and implement `DeliveryQueue` to atomically claim bounded jobs with a lease, finish only if that lease still owns the job, persist retries and disable subscriptions on 404/410. Use `validatePushSubscription` before storing a subscription. The sender also validates it at delivery and restricts destinations to known browser push services.

Delivery defaults to 20 concurrent jobs and caps the batch at 50. Retries are bounded to three attempts. 404/410 expires a device, 429/network/5xx can retry, and other 4xx fail. The provider has an 8-second socket inactivity timeout. Use expiring leases so another run can retry if the worker stops before recording the result. Stable IDs and tags reduce duplicate alerts. Check the device to confirm display after provider acceptance.

## Studio fitness reminders

[Studio Fitness](http://localhost:3001/studio/fitness) uses the [shared notification tables](../../apps/my-dev-studio/supabase/migrations/20261105120000_reusable_notifications.sql) and scopes device registrations and deliveries to `studio-fitness`. See the [Studio server binding](../../apps/my-dev-studio/src/features/fitness/push-server.ts).

1. Apply the Studio migration history. Configure the Studio Supabase project and its server-only `SUPABASE_DB_URL` using the same project for authentication and storage. The app can fall back to a matching `DATABASE_URL` when `SUPABASE_DB_URL` is unset. See the [environment schema](../env/src/index.ts).
2. Generate VAPID keys with `pnpm --filter @shared/notifications exec web-push generate-vapid-keys`. Set `WEB_PUSH_PUBLIC_KEY`, `WEB_PUSH_PRIVATE_KEY` and `WEB_PUSH_SUBJECT` (a contact `mailto:` or HTTPS URL). Keep the private key server-side. If the key pair changes, re-enroll each device.
3. Set a server-only `CRON_SECRET` of at least 32 characters. Configure an external scheduler to call `GET /studio/fitness/notifications/dispatch` on the Studio HTTPS origin every minute with `Authorization: Bearer <CRON_SECRET>`. The [dispatch route](../../apps/my-dev-studio/src/app/studio/fitness/notifications/dispatch/route.ts) returns aggregate counts. Pause that scheduler to stop background dispatch.
4. Sign in with a confirmed account. In **Reminders**, enable **Fitness reminders** and save a schedule. Under **Notifications on this device**, select **Enable on this device** and accept the browser prompt. **Send test** checks delivery independently of the reminder schedule. Confirm the notification appears on the device.
5. On a shared device, select **Disable on this device** before signing out. Studio subscriptions persist across sign-out. The [device settings](../../apps/my-dev-studio/src/features/fitness/push.ts) verify ownership before reporting a subscription or unsubscribing.

In-app reminders remain available without push setup. The [Studio worker](../../apps/my-dev-studio/src/app/studio/fitness/notifications/worker.js/route.ts) is scoped to `/studio/fitness/notifications/`. Push text is generic and clicks open `/studio/fitness`. Follow the [Studio manual checklist](../../docs/testing/manual-testing.md#pageforge-section-authoring) for device verification.
