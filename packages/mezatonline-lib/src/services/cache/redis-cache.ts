import { Redis } from "@upstash/redis";

import type { CacheClient, CacheValue } from "./types";

export class RedisCacheClient implements CacheClient {
  private readonly client: Redis;
  private readonly keyPrefix: string;

  constructor(options: { keyPrefix?: string; token: string; url: string }) {
    if (!options.url || !options.token) throw new Error("Redis is not configured.");
    this.client = new Redis({ token: options.token, url: options.url });
    this.keyPrefix = options.keyPrefix ?? "mezatonline";
  }

  private withPrefix(key: string) {
    return `${this.keyPrefix}:${key}`;
  }

  async set(key: string, value: CacheValue, ttl = 0): Promise<void> {
    await this.client.set(this.withPrefix(key), value, ttl > 0 ? { ex: ttl } : undefined);
  }

  async get(key: string): Promise<string | null> {
    const value = await this.client.get<string>(this.withPrefix(key));
    return value === null || value === undefined ? null : String(value);
  }

  async expire(key: string, ttl: number): Promise<void> {
    await this.client.expire(this.withPrefix(key), ttl);
  }

  async incr(key: string): Promise<number> {
    return await this.client.incr(this.withPrefix(key));
  }
}
