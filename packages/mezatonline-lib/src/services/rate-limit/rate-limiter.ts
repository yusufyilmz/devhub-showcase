import type { CacheClient } from "../cache/types";

export class RateLimiter {
  constructor(
    private readonly cache: CacheClient,
    private readonly limit = 10,
    private readonly windowSeconds = 60,
  ) {}

  async assertAllowed(userId: string): Promise<void> {
    if (!userId) throw new Error("A user id is required.");
    const key = `rate_limit:${userId}`;
    const current = await this.cache.get(key);
    if (!current) {
      await this.cache.set(key, "1", this.windowSeconds);
      return;
    }
    const count = await this.cache.incr(key);
    if (count > this.limit) throw new Error("Too many requests. Try again later.");
  }
}
