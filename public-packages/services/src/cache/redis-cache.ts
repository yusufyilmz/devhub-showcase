import { Redis } from "@upstash/redis";

import { assertPositiveSeconds } from "./expiry.ts";
import type { CacheClient, CacheValue, RedisCacheOptions } from "./types.ts";

const incrementWithExpiryScript = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then
  redis.call('EXPIRE', KEYS[1], ARGV[1])
end
return count`;

export class RedisCacheClient implements CacheClient {
  private readonly client: Redis;
  private readonly keyPrefix: string;

  constructor({ keyPrefix, token, url }: RedisCacheOptions) {
    if (!url?.trim() || !token?.trim() || !keyPrefix?.trim()) {
      throw new Error("Redis is not configured.");
    }
    this.client = new Redis({ token, url });
    this.keyPrefix = keyPrefix;
  }

  private withPrefix(key: string): string {
    return `${this.keyPrefix}:${key}`;
  }

  async set(key: string, value: CacheValue, ttl = 0): Promise<void> {
    if (ttl !== 0) assertPositiveSeconds(ttl);
    await this.client.set(this.withPrefix(key), value, ttl ? { ex: ttl } : undefined);
  }

  async get(key: string): Promise<unknown> {
    return await this.client.get(this.withPrefix(key));
  }

  async expire(key: string, ttl: number): Promise<void> {
    await this.client.expire(this.withPrefix(key), ttl);
  }

  async incr(key: string): Promise<number> {
    return await this.client.incr(this.withPrefix(key));
  }

  async incrementWithExpiry(key: string, windowSeconds: number): Promise<number> {
    assertPositiveSeconds(windowSeconds);
    return this.client.eval<[number], number>(
      incrementWithExpiryScript,
      [this.withPrefix(key)],
      [windowSeconds],
    );
  }
}
