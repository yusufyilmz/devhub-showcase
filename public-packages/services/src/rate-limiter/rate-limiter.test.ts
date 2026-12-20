import { afterEach, describe, expect, it, vi } from "vitest";

import { MemoryCacheClient } from "../cache/memory-cache.ts";
import { RateLimiter } from "./index.ts";

describe("RateLimiter", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each(["", "  "])("rejects an empty id (%j) before touching the store", async (id) => {
    const store = { incrementWithExpiry: vi.fn() };
    await expect(new RateLimiter(store).isAllowed(id)).rejects.toThrow("A user id is required.");
    expect(store.incrementWithExpiry).not.toHaveBeenCalled();
  });

  it("counts concurrent requests atomically and allows a new window", async () => {
    vi.useFakeTimers();
    const limiter = new RateLimiter(new MemoryCacheClient(), 2, 30);
    const results = await Promise.allSettled(
      Array.from({ length: 3 }, () => limiter.isAllowed("member")),
    );
    expect(results.map((result) => result.status)).toEqual(["fulfilled", "fulfilled", "rejected"]);
    expect(results[2]).toMatchObject({ reason: new Error("rate_limited") });
    await expect(limiter.isAllowed("other")).resolves.toBeUndefined();
    vi.advanceTimersByTime(29_999);
    await expect(limiter.isAllowed("member")).rejects.toThrow(/^rate_limited$/);
    vi.advanceTimersByTime(1);
    await expect(limiter.isAllowed("member")).resolves.toBeUndefined();
  });

  it("uses the default 10 attempts per minute and distinct subject keys", async () => {
    const incrementWithExpiry = vi.fn().mockResolvedValueOnce(10).mockResolvedValueOnce(11);
    const limiter = new RateLimiter({ incrementWithExpiry });
    await limiter.isAllowed("a");
    await expect(limiter.isAllowed("b")).rejects.toThrow("rate_limited");
    expect(incrementWithExpiry.mock.calls).toEqual([
      ["rate_limit:a", 60],
      ["rate_limit:b", 60],
    ]);
  });

  it("propagates provider failures and rejects invalid counters", async () => {
    const incrementWithExpiry = vi
      .fn()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(Number.NaN);
    const limiter = new RateLimiter({ incrementWithExpiry });
    await expect(limiter.isAllowed("a")).rejects.toThrow("offline");
    await expect(limiter.isAllowed("a")).rejects.toThrow("Invalid counter");
  });

  it.each([0, -1, 0.1, Number.POSITIVE_INFINITY])(
    "rejects invalid limits and windows (%s)",
    (n) => {
      const store = { incrementWithExpiry: vi.fn() };
      expect(() => new RateLimiter(store, n)).toThrow(RangeError);
      expect(() => new RateLimiter(store, 1, n)).toThrow(RangeError);
    },
  );
});
