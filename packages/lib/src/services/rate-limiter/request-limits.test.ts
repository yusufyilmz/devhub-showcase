import { afterEach, describe, expect, it, vi } from "vitest";

import { allowBillingSession, allowPasswordSignIn, allowPricing } from "./request-limits";

const increment = vi.hoisted(() => vi.fn());
vi.mock("@internal/config/env", () => ({ env: process.env }));
vi.mock("@mydevstudio/services/cache", async (original) => ({
  ...(await original<typeof import("@mydevstudio/services/cache")>()),
  RedisCacheClient: class {
    incrementWithExpiry = increment;
  },
}));

describe("Studio request limits", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("limits the same account across addresses and expires the sign-in window", async () => {
    vi.stubEnv("REDIS_URL", "");
    vi.stubEnv("REDIS_TOKEN", "");
    vi.stubEnv("VERCEL_ENV", "");
    vi.useFakeTimers();
    for (let i = 0; i < 5; i++)
      expect(await allowPasswordSignIn(`192.0.2.${i}`, "user@example.test")).toBe(true);
    expect(await allowPasswordSignIn("192.0.2.10", "user@example.test")).toBe(false);
    expect(await allowPasswordSignIn("192.0.2.10", "another@example.test")).toBe(true);
    vi.advanceTimersByTime(900000);
    expect(await allowPasswordSignIn("192.0.2.10", "user@example.test")).toBe(true);
  });

  it("bounds different accounts on a single client and keeps billing and pricing independent", async () => {
    vi.stubEnv("REDIS_URL", "");
    vi.stubEnv("REDIS_TOKEN", "");
    vi.stubEnv("VERCEL_ENV", "");
    const address = "192.0.2.35";
    for (let i = 0; i < 20; i++)
      expect(await allowPasswordSignIn(address, `${i}@example.test`)).toBe(true);
    expect(await allowPasswordSignIn(address, "new@example.test")).toBe(false);
    for (let i = 0; i < 5; i++) expect(await allowBillingSession(address, "user")).toBe(true);
    expect(await allowBillingSession("192.0.2.36", "user")).toBe(false);
    for (let i = 5; i < 20; i++) expect(await allowBillingSession(address, `user${i}`)).toBe(true);
    expect(await allowBillingSession(address, "other")).toBe(false);
    for (let i = 0; i < 30; i++) expect(await allowPricing(address)).toBe(true);
    expect(await allowPricing(address)).toBe(false);
  });

  it("uses separate opaque counters and propagates outages", async () => {
    vi.stubEnv("REDIS_URL", "https://redis.example.test");
    vi.stubEnv("REDIS_TOKEN", "fixture");
    increment.mockResolvedValue(1);
    expect(await allowPasswordSignIn("192.0.2.1", "user@example.test")).toBe(true);
    expect(increment).toHaveBeenCalledTimes(2);
    expect(increment.mock.calls[0]?.[0]).not.toBe(increment.mock.calls[1]?.[0]);
    expect(JSON.stringify(increment.mock.calls)).not.toMatch(/192\.0\.2|user@example/);
    increment.mockRejectedValueOnce(new Error("offline"));
    await expect(allowBillingSession("192.0.2.1", "user")).rejects.toThrow("offline");
  });

  it("never substitutes a local store on a hosted deployment", async () => {
    vi.stubEnv("REDIS_URL", "");
    vi.stubEnv("REDIS_TOKEN", "");
    vi.stubEnv("VERCEL_ENV", "preview");
    await expect(allowPricing("unknown")).rejects.toThrow();
  });
});
