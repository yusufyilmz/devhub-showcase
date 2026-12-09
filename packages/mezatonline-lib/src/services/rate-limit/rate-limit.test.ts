import { describe, expect, it } from "vitest";

import { MemoryCacheClient } from "../cache/memory-cache";
import { RateLimiter } from "./rate-limiter";

describe("RateLimiter", () => {
  it("allows the configured number of calls and then rejects without the user id", async () => {
    const limiter = new RateLimiter(new MemoryCacheClient(), 2, 60);
    await limiter.assertAllowed("buyer-1");
    await limiter.assertAllowed("buyer-1");
    await expect(limiter.assertAllowed("buyer-1")).rejects.toThrow("Too many requests");
    await expect(limiter.assertAllowed("buyer-1")).rejects.toThrow(
      expect.not.stringContaining("buyer-1"),
    );
  });
});
