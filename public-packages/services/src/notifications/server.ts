import { createHash } from "node:crypto";

import { sendNotification } from "web-push";
import { z } from "zod";

import { type NotificationMessage, notificationSchema } from "./notifications.ts";

export const pushSubscriptionSchema = z
  .object({
    endpoint: z.url().max(2048),
    expirationTime: z.number().nullable().optional(),
    keys: z
      .object({
        auth: z.string().regex(/^[A-Za-z0-9_-]{22}$/),
        p256dh: z.string().regex(/^[A-Za-z0-9_-]{87}$/),
      })
      .strict(),
  })
  .strict();
export type StoredSubscription = z.infer<typeof pushSubscriptionSchema>;
const hosts = [
  "fcm.googleapis.com",
  "updates.push.services.mozilla.com",
  "web.push.apple.com",
  "notify.windows.com",
];
function supportedChannel(url: URL) {
  const { hostname, pathname, search } = url;
  if (hostname === "notify.windows.com" || hostname.endsWith(".notify.windows.com")) {
    return pathname === "/w/" && /^\?token=(?:[a-zA-Z0-9._~+/=-]|%[a-fA-F0-9]{2})+$/.test(search);
  }
  if (search) return false;
  switch (hostname) {
    case "fcm.googleapis.com":
      return /^\/fcm\/send\/[a-zA-Z0-9_:-]+$/.test(pathname);
    case "updates.push.services.mozilla.com":
      return /^\/wpush\/v[12]\/[a-zA-Z0-9_-]+={0,2}$/.test(pathname);
    case "web.push.apple.com":
      return /^\/Q[a-zA-Z0-9_-]+$/.test(pathname);
    default:
      return false;
  }
}

export function validatePushSubscription(input: unknown, allowedHosts: readonly string[] = hosts) {
  const subscription = pushSubscriptionSchema.parse(input);
  const url = new URL(subscription.endpoint);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.hash ||
    url.href !== subscription.endpoint ||
    !supportedChannel(url) ||
    (url.port && url.port !== "443") ||
    !allowedHosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))
  )
    throw new Error("Unsupported push service.");
  if (
    Buffer.from(subscription.keys.p256dh, "base64url").length !== 65 ||
    Buffer.from(subscription.keys.auth, "base64url").length !== 16
  )
    throw new Error("Invalid push keys.");
  return subscription;
}
export function subscriptionFingerprint(endpoint: string) {
  return createHash("sha256").update(endpoint).digest("hex");
}
export type VapidConfig = { subject: string; publicKey: string; privateKey: string };

const base64url = /^[A-Za-z0-9_-]+$/;

/**
 * VAPID settings the host read from its own configuration, or `null` unless all three are
 * valid. It never throws, so key values cannot reach an error message.
 */
export function parseVapidConfig(input: Partial<VapidConfig>): VapidConfig | null {
  const subject = input.subject?.trim();
  const publicKey = input.publicKey?.trim();
  const privateKey = input.privateKey?.trim();
  if (!subject || !publicKey || !privateKey) return null;
  if (!(subject.startsWith("mailto:") || subject.startsWith("https://"))) return null;
  // Uncompressed P-256 public key is 65 bytes (87 base64url chars); private key is 32 (43).
  if (publicKey.length !== 87 || !base64url.test(publicKey)) return null;
  if (privateKey.length !== 43 || !base64url.test(privateKey)) return null;
  return { privateKey, publicKey, subject };
}

export function createPushSender(vapid: VapidConfig) {
  return async (subscription: StoredSubscription, message: NotificationMessage) => {
    validatePushSubscription(subscription);
    const payload = notificationSchema.parse(message);
    await sendNotification(subscription, JSON.stringify(payload), {
      TTL: 300,
      timeout: 8000,
      topic: createHash("sha256")
        .update(payload.tag ?? payload.id)
        .digest("base64url")
        .slice(0, 32),
      urgency: "normal",
      vapidDetails: vapid,
    });
  };
}
export type PushDelivery = {
  id: string;
  lease: string;
  attempt: number;
  subscription: StoredSubscription;
  message: NotificationMessage;
};
export interface DeliveryQueue {
  claim(limit: number): Promise<PushDelivery[]>;
  finish(delivery: PushDelivery, outcome: "sent" | "expired" | "retry" | "failed"): Promise<void>;
}
export async function deliverQueuedNotifications(
  queue: DeliveryQueue,
  send: (subscription: StoredSubscription, message: NotificationMessage) => Promise<unknown>,
  limit = 20,
) {
  const deliveries = await queue.claim(Math.max(1, Math.min(limit, 50)));
  const outcomes = await Promise.allSettled(
    deliveries.map(async (delivery) => {
      let outcome: "sent" | "expired" | "retry" | "failed" = "sent";
      try {
        await send(delivery.subscription, delivery.message);
      } catch (error) {
        outcome = failureOutcome(error, delivery.attempt);
      }
      await queue.finish(delivery, outcome);
      return outcome;
    }),
  );
  if (outcomes.some((result) => result.status === "rejected"))
    throw new Error("Notification queue persistence unavailable.");
  const count = (value: string) =>
    outcomes.filter((result) => result.status === "fulfilled" && result.value === value).length;
  return {
    expired: count("expired"),
    failed: count("failed"),
    processed: deliveries.length,
    retry: count("retry"),
    sent: count("sent"),
  };
}
/**
 * What one failed push means: `expired` when the device is gone (404 or 410), `retry` when a
 * later attempt may work, or `failed` when it never will.
 */
export function classifyPushFailure(error: unknown): "expired" | "retry" | "failed" {
  const status =
    error && typeof error === "object" && "statusCode" in error ? error.statusCode : undefined;
  if (status === 404 || status === 410) return "expired";
  if (typeof status === "number" && status >= 400 && status < 500 && status !== 429)
    return "failed";
  return "retry";
}
function failureOutcome(error: unknown, attempt: number) {
  const outcome = classifyPushFailure(error);
  return outcome === "retry" && attempt >= 3 ? "failed" : outcome;
}
