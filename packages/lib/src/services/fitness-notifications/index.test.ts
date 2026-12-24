import { beforeEach, describe, expect, it, vi } from "vitest";

import { sendNotification } from "web-push";

const mocks = vi.hoisted(() => ({
  accounts: vi.fn(),
  claim: vi.fn(),
  cleanNotifications: vi.fn(),
  deviceEnabled: vi.fn(),
  disableDevice: vi.fn(),
  due: vi.fn(),
  enqueueReminder: vi.fn(),
  execute: vi.fn(),
  find: vi.fn(),
  finish: vi.fn(),
  identity: vi.fn(),
  origin: vi.fn(),
  saveDevice: vi.fn(),
}));
vi.mock("../../db/client", () => ({ database: () => ({ execute: mocks.execute }) }));
vi.mock("../../repositories/workspace/index", () => ({
  WorkspaceRepository: class {
    find = mocks.find;
  },
}));
vi.mock("../../repositories/fitness-notifications/index", () => ({
  cleanNotifications: mocks.cleanNotifications,
  deviceEnabled: mocks.deviceEnabled,
  disableDevice: mocks.disableDevice,
  enqueueReminder: mocks.enqueueReminder,
  fitnessDeliveryQueue: () => ({ claim: mocks.claim, finish: mocks.finish }),
  notificationAccountIds: mocks.accounts,
  saveDevice: mocks.saveDevice,
}));
vi.mock("./reminders", () => ({ dueFitnessReminders: mocks.due }));
vi.mock("web-push", () => ({ sendNotification: vi.fn() }));

import { createFitnessNotificationHandlers } from "./index";

const owner = "00000000-0000-4000-8000-000000000001";
const second = "00000000-0000-4000-8000-000000000002";
const secret = "fixture-cron-secret-at-least-32-characters";
function request(method: string, body?: unknown) {
  return new Request("https://app.test/api/notifications", {
    method,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}
describe("Fitness notification service", () => {
  const configuration = {
    cronSecret: secret,
    privateKey: "private-fixture-key",
    publicKey: "public-fixture-key",
    subject: "mailto:test@example.com",
  };
  const { dispatchReminders, notificationRequest, testNotification } =
    createFitnessNotificationHandlers({
      configuration: () => configuration,
      identify: mocks.identity,
      sameOrigin: mocks.origin,
    });

  beforeEach(() => {
    vi.clearAllMocks();
    mocks.identity.mockResolvedValue(owner);
    configuration.privateKey = "private-fixture-key";
    mocks.origin.mockReturnValue(true);
    mocks.execute.mockResolvedValue([{ revision: 7 }]);
    mocks.claim.mockResolvedValue([]);
    mocks.deviceEnabled.mockResolvedValue(true);
    mocks.find.mockResolvedValue(null);
    mocks.accounts.mockResolvedValue([owner, second]);
    mocks.due.mockReturnValue([]);
  });
  it("isolates Studio subscriptions and uses a fixed private destination for tests and reminders", async () => {
    const app = "studio-fitness";
    const url = "/studio/fitness";
    const endpoint = "https://fcm.googleapis.com/fcm/send/device";
    const studio = createFitnessNotificationHandlers({
      application: { id: app, url },
      configuration: () => configuration,
      identify: mocks.identity,
      sameOrigin: mocks.origin,
    });
    const status = await studio.notificationRequest(
      request("POST", { action: "status", endpoint }),
    );
    expect(await status.json()).toEqual({ enabled: true });
    expect(mocks.deviceEnabled).toHaveBeenCalledWith(app, owner, endpoint);
    await studio.testNotification(request("POST", { endpoint }));
    expect(mocks.enqueueReminder).toHaveBeenCalledWith(
      app,
      owner,
      expect.any(String),
      expect.objectContaining({ url }),
      endpoint,
    );
    mocks.find.mockResolvedValue({ revision: 3, state: {} });
    mocks.due.mockReturnValue([{ key: "one", url: "/?task=private" }]);
    const dispatched = await studio.dispatchReminders(
      new Request("https://app.test/dispatch", { headers: { authorization: `Bearer ${secret}` } }),
    );
    expect(dispatched.status).toBe(200);
    expect(mocks.accounts).toHaveBeenCalledWith(app);
    expect(mocks.enqueueReminder).toHaveBeenCalledWith(
      app,
      second,
      expect.any(String),
      expect.objectContaining({ url }),
      undefined,
      3,
    );
    expect(JSON.stringify(mocks.enqueueReminder.mock.calls)).not.toContain("private");
    mocks.deviceEnabled.mockResolvedValue(false);
    mocks.enqueueReminder.mockClear();
    expect((await studio.testNotification(request("POST", { endpoint }))).ok).toBe(false);
    expect(mocks.enqueueReminder).not.toHaveBeenCalled();
  });
  it("exposes only the public key and current revision to a confirmed account", async () => {
    const result = await notificationRequest(request("GET"));
    expect(result.headers.get("cache-control")).toBe("private, no-store");
    expect(await result.json()).toEqual({
      configured: true,
      publicKey: "public-fixture-key",
      revision: 7,
    });
    mocks.identity.mockResolvedValue(null);
    expect((await notificationRequest(request("GET"))).status).toBe(403);
    expect(mocks.execute).toHaveBeenCalledTimes(1);
  });
  it("rejects cross-origin changes, oversized input, invalid endpoints and unavailable setup", async () => {
    mocks.origin.mockReturnValue(false);
    expect(
      (
        await notificationRequest(
          request("DELETE", { endpoint: "https://fcm.googleapis.com/fcm/send/x" }),
        )
      ).status,
    ).toBe(403);
    mocks.origin.mockReturnValue(true);
    expect(
      (
        await notificationRequest(
          new Request("https://app.test", { body: "x".repeat(8193), method: "POST" }),
        )
      ).status,
    ).toBe(413);
    expect((await notificationRequest(request("POST", { subscription: {} }))).status).toBe(400);
    configuration.privateKey = "";
    expect((await notificationRequest(request("POST", { subscription: {} }))).status).toBe(503);
    expect(mocks.saveDevice).not.toHaveBeenCalled();
    expect(mocks.disableDevice).not.toHaveBeenCalled();
  });
  it("accepts only a registered-device endpoint for tests and does not accept custom message text", async () => {
    expect(
      (
        await testNotification(
          request("POST", {
            endpoint: "https://fcm.googleapis.com/fcm/send/fixture",
            title: "attacker",
          }),
        )
      ).status,
    ).toBe(503);
    expect(mocks.enqueueReminder).not.toHaveBeenCalled();
    const result = await testNotification(
      request("POST", { endpoint: "https://fcm.googleapis.com/fcm/send/fixture" }),
    );
    expect(result.status).toBe(503); // No subscribed delivery: never claim success.
    expect(sendNotification).not.toHaveBeenCalled();
    expect(mocks.enqueueReminder).toHaveBeenCalledWith(
      "fitness-os",
      owner,
      expect.any(String),
      expect.objectContaining({ title: "My Fitness Studio" }),
      "https://fcm.googleapis.com/fcm/send/fixture",
    );
  });
  it("guards the worker, processes devices across accounts and avoids sensitive reminder text", async () => {
    expect((await dispatchReminders(request("GET"))).status).toBe(403);
    expect(mocks.find).not.toHaveBeenCalled();
    mocks.find.mockResolvedValue({ revision: 9, state: {} });
    mocks.due.mockReturnValue([
      {
        key: "fixture",
        notes: "Private dosage",
        taskTitle: "Private health title",
        url: "/?view=day&date=2026-11-06",
      },
    ]);
    const result = await dispatchReminders(
      new Request("https://app.test/api/cron/notifications?user=other", {
        headers: { authorization: `Bearer ${secret}` },
      }),
    );
    expect(result.status).toBe(200);
    expect(mocks.find).toHaveBeenCalledWith(owner);
    expect(mocks.find).toHaveBeenCalledWith(second);
    expect(mocks.enqueueReminder).toHaveBeenCalledWith(
      "fitness-os",
      owner,
      expect.any(String),
      expect.objectContaining({
        body: "You have a task due. Open the app to see it.",
        title: "My Fitness Studio reminder",
      }),
      undefined,
      9,
    );
    expect(mocks.enqueueReminder).toHaveBeenCalledWith(
      "fitness-os",
      second,
      expect.any(String),
      expect.anything(),
      undefined,
      9,
    );
    expect(JSON.stringify(mocks.enqueueReminder.mock.calls)).not.toContain("Private");
  });
});
