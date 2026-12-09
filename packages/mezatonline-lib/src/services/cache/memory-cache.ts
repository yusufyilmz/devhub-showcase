import type { CacheClient, CacheValue } from "./types";

type Entry = { expiresAt: number | null; value: string };

export class MemoryCacheClient implements CacheClient {
  private readonly entries = new Map<string, Entry>();

  async set(key: string, value: CacheValue, ttl = 0): Promise<void> {
    this.entries.set(key, {
      expiresAt: ttl > 0 ? Date.now() + ttl * 1000 : null,
      value: String(value),
    });
  }

  async get(key: string): Promise<string | null> {
    const entry = this.entries.get(key);
    if (!entry) return null;
    if (entry.expiresAt !== null && entry.expiresAt <= Date.now()) {
      this.entries.delete(key);
      return null;
    }
    return entry.value;
  }

  async expire(key: string, ttl: number): Promise<void> {
    const entry = this.entries.get(key);
    if (!entry) return;
    entry.expiresAt = Date.now() + ttl * 1000;
  }

  async incr(key: string): Promise<number> {
    const current = Number(await this.get(key)) || 0;
    const next = current + 1;
    const existing = this.entries.get(key);
    this.entries.set(key, { expiresAt: existing?.expiresAt ?? null, value: String(next) });
    return next;
  }
}
