import { assertPositiveSeconds } from "./expiry.ts";
import type { CacheClient, CacheValue } from "./types.ts";

type Entry = { expiresAt: number | null; value: string };

/** One store per instance. Use a shared backend for limits across processes. */
export class MemoryCacheClient implements CacheClient {
  private readonly entries = new Map<string, Entry>();
  private nextSweep = Date.now() + 60_000;

  private read(key: string) {
    const entry = this.entries.get(key);
    if (entry && entry.expiresAt !== null && entry.expiresAt <= Date.now()) {
      this.entries.delete(key);
      return undefined;
    }
    return entry;
  }

  private write(key: string, entry: Entry) {
    const now = Date.now();
    // Reclaim expired keys even when their owners never make another request.
    if (now >= this.nextSweep) {
      for (const [name, { expiresAt }] of this.entries) {
        if (expiresAt !== null && expiresAt <= now) this.entries.delete(name);
      }
      this.nextSweep = now + 60_000;
    }
    this.entries.set(key, entry);
  }

  async set(key: string, value: CacheValue, ttl = 0): Promise<void> {
    if (ttl !== 0) assertPositiveSeconds(ttl);
    this.write(key, {
      expiresAt: ttl ? Date.now() + ttl * 1000 : null,
      value: String(value),
    });
  }

  async get(key: string): Promise<string | null> {
    return this.read(key)?.value ?? null;
  }

  async expire(key: string, ttl: number): Promise<void> {
    if (!Number.isSafeInteger(ttl)) throw new RangeError("Invalid expiry in seconds.");
    const entry = this.read(key);
    if (!entry) return;
    if (ttl <= 0) this.entries.delete(key);
    else entry.expiresAt = Date.now() + ttl * 1000;
  }

  async incr(key: string): Promise<number> {
    return this.increment(key);
  }

  async incrementWithExpiry(key: string, windowSeconds: number): Promise<number> {
    assertPositiveSeconds(windowSeconds);
    return this.increment(key, windowSeconds);
  }

  // Keep the read, update and initial expiry synchronous so concurrent calls cannot interleave.
  private increment(key: string, windowSeconds?: number) {
    const entry = this.read(key);
    const current = entry ? Number(entry.value) : 0;
    if (!Number.isSafeInteger(current) || (entry && String(current) !== entry.value)) {
      throw new Error("Invalid counter");
    }
    const next = current + 1;
    if (!Number.isSafeInteger(next)) throw new RangeError("Counter overflow");
    const expiresAt =
      next === 1 && windowSeconds !== undefined
        ? Date.now() + windowSeconds * 1000
        : (entry?.expiresAt ?? null);
    this.write(key, { expiresAt, value: String(next) });
    return next;
  }
}
