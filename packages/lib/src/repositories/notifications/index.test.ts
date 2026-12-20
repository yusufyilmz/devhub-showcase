import { beforeEach, describe, expect, it, vi } from "vitest";

import type { SQL } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";

import { subscriptionFingerprint } from "@mydevstudio/services/notifications/server";

import {
  deviceEnabled,
  disableDevice,
  fitnessDeliveryQueue,
  notificationAccountIds,
  saveDevice,
} from "./index";

const execute = vi.hoisted(() => vi.fn());
vi.mock("../../db/client", () => ({
  database: () => ({
    execute,
    transaction: (run: (tx: unknown) => Promise<unknown>) => run({ execute }),
  }),
}));

const studio = "studio-fitness";
const owner = "00000000-0000-4000-8000-000000000001";
const endpoint = "https://fcm.googleapis.com/fcm/send/fixture";
function statement() {
  const query: SQL = execute.mock.calls.at(-1)?.[0];
  return new PgDialect().sqlToQuery(query);
}
describe("Fitness notification boundaries", () => {
  beforeEach(() => execute.mockReset().mockResolvedValue([]));
  it("checks and disables only the matching app, owner and device", async () => {
    expect(await deviceEnabled(studio, owner, endpoint)).toBe(false);
    expect(statement().sql).toContain(
      "where user_id=$1::uuid and app_id=$2 and endpoint_hash=$3 and enabled",
    );
    expect(statement().params).toEqual([owner, studio, subscriptionFingerprint(endpoint)]);
    expect(await disableDevice(studio, owner, endpoint)).toBe(false);
    expect(statement().sql).toContain("where user_id=$1::uuid and app_id=$2 and endpoint_hash=$3");
    expect(statement().params).toEqual([owner, studio, subscriptionFingerprint(endpoint)]);
    execute.mockResolvedValue([{ id: "device" }]);
    expect(await disableDevice("fitness-os", owner, endpoint)).toBe(true);
    expect(statement().params).toEqual([owner, "fitness-os", subscriptionFingerprint(endpoint)]);
  });
  it("prevents a conflicting endpoint from changing owners", async () => {
    const subscription = { endpoint, keys: { auth: "A".repeat(22), p256dh: "A".repeat(87) } };
    await expect(saveDevice(studio, owner, subscription)).rejects.toThrow("another account");
    expect(statement().sql).toContain("on conflict(app_id,endpoint_hash)");
    expect(statement().sql).toContain("where notification_devices.user_id=excluded.user_id");
    expect(statement().params.slice(0, 4)).toEqual([owner, studio, owner, studio]);
  });
  it("keeps app-level discovery and owner claims separate, including retries and tests", async () => {
    await notificationAccountIds(studio);
    expect(statement().params).toEqual([studio, studio]);
    await fitnessDeliveryQueue(studio, owner, "one-test").claim(10);
    expect(statement().sql).toContain("where q.user_id=$1::uuid and q.app_id=$2 and d.enabled");
    expect(statement().params.slice(0, 4)).toEqual([owner, studio, false, "one-test"]);
    await fitnessDeliveryQueue("fitness-os", owner).claim(10);
    expect(statement().params.slice(0, 4)).toEqual([owner, "fitness-os", true, ""]);
  });
});
