<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# Notifications catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup "push" --package @shared/notifications --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup '<ExportName>' --package @shared/notifications`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

| Entry | Responsibility |
| --- | --- |
| `@shared/notifications` | Validated message shape, same-origin URL guard, browser capability detection and stable message IDs |
| `@shared/notifications/client` | NotificationClient: explicit permission, worker registration, push subscription/unsubscription and foreground display; capturePwaInstall |
| `@shared/notifications/websocket` | Backend-independent authenticated WebSocket client, reconnect/backoff, bounded message validation and duplicate filtering |
| `@shared/notifications/server` | Server-only VAPID sender, restricted push endpoint validation, subscription fingerprint and lease-aware delivery queue contract |
| `@shared/notifications/worker` | Generates a service worker for visible push, safe click navigation, receipt-based foreground deduplication and public offline fallback |

No React, Supabase, fitness scheduling, user identity or database access is required by the package. Apps own authorization, persistence, scheduling and their manifest. The companion `@shared/ui/socials/notification-preferences` accepts presentation props and callbacks; it does not choose an API or store subscriptions.

## Generated package reference

| Import                            | Source / condition   | Declared symbols                                                                                                                                                                                        |
| --------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/notifications`           | `./src/index.ts`     | `localNotificationUrl`, `notificationCapabilities`, `notificationSchema`, `stableNotificationId`, `type ConnectionState`, `type NotificationMessage`                                                    |
| `@shared/notifications/client`    | `./src/client.ts`    | `NotificationClient`, `capturePwaInstall`, `requestWebNotificationPermission`, `type InstallPrompt`, `type PushRecord`                                                                                  |
| `@shared/notifications/server`    | `./src/server.ts`    | `createPushSender`, `deliverQueuedNotifications`, `pushSubscriptionSchema`, `subscriptionFingerprint`, `type DeliveryQueue`, `type PushDelivery`, `type StoredSubscription`, `validatePushSubscription` |
| `@shared/notifications/websocket` | `./src/websocket.ts` | `connectNotificationSocket`                                                                                                                                                                             |
| `@shared/notifications/worker`    | `./src/worker.ts`    | `notificationWorker`                                                                                                                                                                                    |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script      | Command                                       |
| ----------- | --------------------------------------------- |
| `build`     | `tsdown`                                      |
| `depcheck`  | `dev-tools check-depcheck --workspace "$PWD"` |
| `format`    | `biome format --write .`                      |
| `lint`      | `biome lint .`                                |
| `test`      | `vitest run`                                  |
| `typecheck` | `tsc --noEmit`                                |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `web-push`                  | `4.0.0`          | dependencies    |
| `zod`                       | `4.6.7`          | dependencies    |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@types/node`               | `26.6.12`        | devDependencies |
| `@types/web-push`           | `3.6.4`          | devDependencies |
| `typescript`                | `7.1.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
