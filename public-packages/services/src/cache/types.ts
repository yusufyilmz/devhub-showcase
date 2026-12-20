export type CacheValue = string | number | Buffer;

export interface RedisCacheOptions {
  keyPrefix: string;
  token: string;
  url: string;
}

export interface CacheClient {
  expire: (key: string, ttl: number) => Promise<void>;
  get: (key: string) => Promise<unknown>;
  incr: (key: string) => Promise<number>;
  incrementWithExpiry: (key: string, windowSeconds: number) => Promise<number>;
  set: (key: string, value: CacheValue, ttl?: number) => Promise<void>;
}
