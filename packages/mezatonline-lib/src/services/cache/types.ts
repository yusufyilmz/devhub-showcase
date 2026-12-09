export type CacheValue = string | number | Buffer;

export interface CacheClient {
  expire: (key: string, ttl: number) => Promise<void>;
  get: (key: string) => Promise<string | null>;
  incr: (key: string) => Promise<number>;
  set: (key: string, value: CacheValue, ttl?: number) => Promise<void>;
}
