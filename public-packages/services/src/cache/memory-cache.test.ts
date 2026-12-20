import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MemoryCacheClient } from "./memory-cache.ts";

describe("MemoryCacheClient", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("preserves an existing deadline across concurrent increments", async () => {
    const cache = new MemoryCacheClient();
    await cache.set("count", 1, 2);
    vi.advanceTimersByTime(1_000);
    expect(await Promise.all([cache.incr("count"), cache.incr("count")])).toEqual([2, 3]);
    expect(await cache.get("count")).toBe("3");
    vi.advanceTimersByTime(1_000);
    expect(await cache.get("count")).toBeNull();
  });

  it("expires live entries without reviving expired ones", async () => {
    const cache = new MemoryCacheClient();
    await cache.set("value", "result");
    vi.advanceTimersByTime(65_000);
    expect(await cache.get("value")).toBe("result");
    await cache.expire("value", 1);
    vi.advanceTimersByTime(1_000);
    await cache.expire("value", 10);
    expect(await cache.get("value")).toBeNull();
  });

  it("leaves stored values intact on invalid counts or windows", async () => {
    const cache = new MemoryCacheClient();
    await cache.set("key", "text");
    await expect(cache.incr("key")).rejects.toThrow("Invalid counter");
    await expect(cache.incrementWithExpiry("count", 0)).rejects.toThrow(RangeError);
    await expect(cache.set("key", 1, -1)).rejects.toThrow(RangeError);
    expect(await cache.get("key")).toBe("text");
    expect(await cache.get("count")).toBeNull();
  });
});
