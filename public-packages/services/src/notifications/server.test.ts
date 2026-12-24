import { describe, expect, it, vi } from "vitest";

import {
  classifyPushFailure,
  createPushSender,
  deliverQueuedNotifications,
  type PushDelivery,
  parseVapidConfig,
  validatePushSubscription,
} from "./server";

const transport = vi.hoisted(() => vi.fn());
vi.mock("web-push", () => ({ sendNotification: transport }));
const subscription = {
  endpoint: "https://fcm.googleapis.com/fcm/send/fixture:token",
  keys: {
    auth: Buffer.alloc(16).toString("base64url"),
    p256dh: Buffer.alloc(65, 4).toString("base64url"),
  },
};
const message = { body: "Open app", id: "reminder-1", title: "Reminder", url: "/" };
function delivery(attempt = 1): PushDelivery {
  return { attempt, id: "one", lease: "lease-1", message, subscription };
}

describe("push delivery boundaries", () => {
  it("rejects arbitrary endpoints, credentials, ports and lookalike hosts", () => {
    for (const endpoint of [
      "http://fcm.googleapis.com/a",
      "https://127.0.0.1/",
      "https://fcm.googleapis.com.evil.test/a",
      "https://user@fcm.googleapis.com/a",
      "https://fcm.googleapis.com:444/a",
    ]) {
      expect(() => validatePushSubscription({ ...subscription, endpoint })).toThrow();
    }
    expect(validatePushSubscription(subscription)).toEqual(subscription);
    expect(
      validatePushSubscription({
        ...subscription,
        endpoint: "https://web.push.apple.com/Qfixture",
      }).endpoint,
    ).toContain("apple.com");
  });
  it.each([
    "https://fcm.googleapis.com/fcm/send/",
    "https://fcm.googleapis.com/fcm/send/token/more",
    "https://fcm.googleapis.com/fcm/send/a?other=1",
    "https://fcm.googleapis.com/test",
    "https://updates.push.services.mozilla.com/wpush/v2/a%2Fb",
    "https://web.push.apple.com/status",
    "https://wns2-fixture.notify.windows.com/w/?token=one&token=two",
    "https://wns2-fixture.notify.windows.com/other?token=one",
  ])("rejects unsupported provider routes before sending to %s", async (endpoint) => {
    transport.mockClear();
    const send = createPushSender({
      privateKey: "test",
      publicKey: "test",
      subject: "mailto:test@example.com",
    });
    await expect(send({ ...subscription, endpoint }, message)).rejects.toThrow("Unsupported");
    expect(transport).not.toHaveBeenCalled();
  });

  it.each([
    "https://updates.push.services.mozilla.com/wpush/v2/fixture-1",
    "https://wns2-fixture.notify.windows.com/w/?token=fixture%2Fvalue%3D",
  ])("accepts a supported push channel at %s", (endpoint) => {
    expect(validatePushSubscription({ ...subscription, endpoint }).endpoint).toBe(endpoint);
  });

  it("validates keys and payload and supplies VAPID per call without global state", async () => {
    expect(() =>
      validatePushSubscription({ ...subscription, keys: { ...subscription.keys, auth: "bad" } }),
    ).toThrow();
    const vapid = {
      privateKey: "private-test-key",
      publicKey: "public-test-key",
      subject: "mailto:test@example.com",
    };
    await createPushSender(vapid)(subscription, message);
    expect(transport).toHaveBeenLastCalledWith(
      subscription,
      JSON.stringify(message),
      expect.objectContaining({
        TTL: 300,
        timeout: 8000,
        topic: expect.stringMatching(/^[\w-]{32}$/),
        vapidDetails: vapid,
      }),
    );
    await expect(
      createPushSender(vapid)(subscription, { ...message, title: "a".repeat(101) }),
    ).rejects.toThrow();
  });
  it.each([
    [410, 1, "expired"],
    [404, 3, "expired"],
    [429, 1, "retry"],
    [503, 1, "retry"],
    [503, 3, "failed"],
    [400, 1, "failed"],
  ] as const)(
    "classifies provider %s on attempt %s as %s",
    async (statusCode, attempt, expected) => {
      const finish = vi.fn();
      const row = delivery(attempt);
      const claim = vi.fn().mockResolvedValue([row]);
      const result = await deliverQueuedNotifications(
        { claim, finish },
        async () => {
          throw Object.assign(new Error("Provider refused"), { statusCode });
        },
        200,
      );
      expect(claim).toHaveBeenCalledWith(50);
      expect(finish).toHaveBeenCalledWith(row, expected);
      expect(result[expected]).toBe(1);
    },
  );
  it("finishes every claimed send before reporting a persistence failure", async () => {
    const finish = vi
      .fn()
      .mockRejectedValueOnce(new Error("private database error"))
      .mockResolvedValueOnce(undefined);
    const send = vi.fn().mockResolvedValue(undefined);
    await expect(
      deliverQueuedNotifications(
        { claim: async () => [delivery(), { ...delivery(), id: "two" }], finish },
        send,
      ),
    ).rejects.toThrow("Notification queue persistence unavailable.");
    expect(finish).toHaveBeenCalledTimes(2);
    expect(send).toHaveBeenCalledTimes(2);
  });
});

describe("classifyPushFailure", () => {
  it.each([
    [404, "expired"],
    [410, "expired"],
    [429, "retry"],
    [500, "retry"],
    [503, "retry"],
    [400, "failed"],
    [413, "failed"],
  ])("classifies status %i as %s", (statusCode, outcome) => {
    expect(classifyPushFailure({ statusCode })).toBe(outcome);
  });

  it("retries an error without a status", () => {
    expect(classifyPushFailure(new Error("timeout"))).toBe("retry");
    expect(classifyPushFailure(undefined)).toBe("retry");
  });
});

describe("parseVapidConfig", () => {
  const valid = {
    privateKey: "b".repeat(43),
    publicKey: "A".repeat(87),
    subject: "mailto:ops@example.com",
  };

  it("returns trimmed settings the sender accepts", () => {
    expect(parseVapidConfig({ ...valid, subject: ` ${valid.subject} ` })).toEqual(valid);
    expect(parseVapidConfig({ ...valid, subject: "https://example.com" })).not.toBeNull();
  });

  it.each([
    { subject: undefined },
    { publicKey: " " },
    { privateKey: undefined },
    { subject: "ops@example.com" },
    { publicKey: "A".repeat(86) },
    { publicKey: `${"A".repeat(86)}=` },
    { privateKey: "b".repeat(44) },
    { privateKey: `${"b".repeat(42)}+` },
  ])("returns null for %o", (change) => {
    expect(parseVapidConfig({ ...valid, ...change })).toBeNull();
  });
});
