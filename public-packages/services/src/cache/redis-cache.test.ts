import { beforeEach, describe, expect, it, vi } from "vitest";

import { type CacheClient, RedisCacheClient } from "./index.ts";

const redis = vi.hoisted(() => ({
  connect: vi.fn(),
  eval: vi.fn(),
  expire: vi.fn(),
  get: vi.fn(),
  incr: vi.fn(),
  set: vi.fn(),
}));

vi.mock("@upstash/redis", () => ({
  Redis: class {
    constructor(options: unknown) {
      redis.connect(options);
      Object.assign(this, redis);
    }
  },
}));

const credentials = { token: "fictional-token", url: "https://redis.example.test" };
function createCache(): CacheClient {
  return new RedisCacheClient({ ...credentials, keyPrefix: "tenant:search" });
}

describe("RedisCacheClient", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it.each([{ url: "" }, { token: " " }, { keyPrefix: "" }])(
    "rejects incomplete settings (%j) before connecting without echoing credentials",
    (missing) => {
      expect(
        () => new RedisCacheClient({ ...credentials, keyPrefix: "tenant", ...missing }),
      ).toThrow(/^Redis is not configured\.$/);
      expect(redis.connect).not.toHaveBeenCalled();
    },
  );

  it("preserves JSON that the provider already decoded", async () => {
    const result = { examined: 1, jobs: [] };
    redis.get.mockResolvedValueOnce(result);
    expect(await createCache().get("search")).toEqual(result);
  });

  it("rejects a negative write TTL instead of storing an unbounded entry", async () => {
    await expect(createCache().set("search", "result", -1)).rejects.toThrow(RangeError);
    expect(redis.set).not.toHaveBeenCalled();
  });

  it("uses the supplied credentials and prefixes reads and writes with optional expiry", async () => {
    const cache = createCache();
    expect(redis.connect).toHaveBeenCalledWith(credentials);
    redis.get.mockResolvedValueOnce("result").mockResolvedValueOnce(null);
    await cache.set("a", "result", 90);
    await cache.set("b", 42);
    expect(redis.set).toHaveBeenCalledWith("tenant:search:a", "result", { ex: 90 });
    expect(redis.set).toHaveBeenCalledWith("tenant:search:b", 42, undefined);
    expect(await cache.get("a")).toBe("result");
    expect(await cache.get("missing")).toBeNull();
    expect(redis.get).toHaveBeenCalledWith("tenant:search:a");
  });

  it("prefixes standalone increment and expiry requests", async () => {
    const cache = createCache();
    redis.incr.mockResolvedValueOnce(3);
    expect(await cache.incr("count")).toBe(3);
    await cache.expire("count", 120);
    expect(redis.incr).toHaveBeenCalledWith("tenant:search:count");
    expect(redis.expire).toHaveBeenCalledWith("tenant:search:count", 120);
  });

  it("increments and starts expiry only on the first count in a single Redis script", async () => {
    const cache = createCache();
    redis.eval.mockResolvedValueOnce(1).mockResolvedValueOnce(2);
    expect(await cache.incrementWithExpiry("count", 60)).toBe(1);
    expect(await cache.incrementWithExpiry("count", 60)).toBe(2);
    expect(redis.eval).toHaveBeenCalledTimes(2);
    expect(redis.eval).toHaveBeenCalledWith(expect.any(String), ["tenant:search:count"], [60]);
    const script = redis.eval.mock.calls[0]?.[0].replace(/\s+/g, " ");
    expect(script).toContain("local count = redis.call('INCR', KEYS[1])");
    expect(script).toContain(
      "if count == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end return count",
    );
    expect(redis.incr).not.toHaveBeenCalled();
    expect(redis.expire).not.toHaveBeenCalled();
  });

  it.each([0, -1, 0.5, Number.NaN])(
    "rejects invalid window %s before incrementing",
    async (seconds) => {
      await expect(createCache().incrementWithExpiry("count", seconds)).rejects.toThrow(RangeError);
      expect(redis.eval).not.toHaveBeenCalled();
    },
  );

  it("propagates provider failures so the caller can refuse a request", async () => {
    const offline = new Error("offline");
    redis.eval.mockRejectedValueOnce(offline);
    await expect(createCache().incrementWithExpiry("count", 60)).rejects.toBe(offline);
  });
});
