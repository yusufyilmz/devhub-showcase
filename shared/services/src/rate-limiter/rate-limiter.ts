/** Increment once and set the expiry on the first attempt in the same operation. */
export interface RateLimitStore {
  incrementWithExpiry(key: string, windowSeconds: number): Promise<number>;
}

export class RateLimiter {
  constructor(
    private readonly store: RateLimitStore,
    private readonly limit: number = 10,
    private readonly windowSeconds: number = 60,
  ) {
    if (!Number.isSafeInteger(limit) || limit < 1) throw new RangeError("Invalid attempt limit");
    if (!Number.isSafeInteger(windowSeconds) || windowSeconds < 1)
      throw new RangeError("Invalid window duration");
  }

  public async isAllowed(userId: string): Promise<void> {
    if (!userId?.trim()) throw new Error("A user id is required.");
    const count = await this.store.incrementWithExpiry(`rate_limit:${userId}`, this.windowSeconds);
    if (!Number.isSafeInteger(count) || count < 1) throw new Error("Invalid counter");
    if (count > this.limit) throw new Error("rate_limited");
  }
}
