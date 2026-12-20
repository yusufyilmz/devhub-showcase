import { execFile } from "node:child_process";
import { promisify } from "node:util";

import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { freeChatAllowance } from "./free-chat";

const evaluate = vi.hoisted(() => vi.fn());
vi.mock("@internal/config/env", () => ({ env: {} }));
vi.mock("@upstash/redis", () => ({
  Redis: class {
    eval = evaluate;
  },
}));

describe("Free chat allowance", () => {
  it("uses the reservation day for a late commit but the current clock for expiring holds", async () => {
    const started = Date.parse("2026-12-17T23:59:59Z");
    const now = started + 2000;
    vi.spyOn(Date, "now").mockReturnValue(now);
    evaluate.mockResolvedValueOnce(0);
    await expect(freeChatAllowance("alice", "commit", "last", started)).resolves.toBe(0);
    expect(evaluate).toHaveBeenCalledWith(
      expect.any(String),
      [
        "mydevstudio:free-chat:2026-12-17:alice",
        "mydevstudio:free-chat:2026-12-17:global",
        "mydevstudio:free-chat:2026-12-17:attempts:alice",
      ],
      ["commit", "last", now],
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it.each([null, "1", 0.5, 3])("rejects an invalid Redis result (%s)", async (value) => {
    evaluate.mockResolvedValueOnce(value);
    await expect(freeChatAllowance("alice", "read")).rejects.toThrow("Chat allowance unavailable");
  });
});

// Use the production Lua and key construction against a disposable, network-isolated Redis.
// The ordinary unit suite needs neither Docker nor a configured provider.
describe.runIf(process.env.TEST_COMPANION_REDIS === "1")("Free chat Redis reservations", () => {
  const exec = promisify(execFile);
  let container: string;
  async function redis(...args: string[]) {
    const { stdout } = await exec("docker", ["exec", container, "redis-cli", "--raw", ...args]);
    return stdout.trim();
  }

  beforeAll(async () => {
    const { stdout } = await exec("docker", [
      "run",
      "--rm",
      "--detach",
      "--network",
      "none",
      "redis:7-alpine",
    ]);
    container = stdout.trim();
    await vi.waitFor(
      async () => {
        if ((await redis("PING")) !== "PONG") throw new Error("Redis is starting");
      },
      { timeout: 5000 },
    );
    evaluate.mockImplementation(async (lua: string, keys: string[], args: (string | number)[]) =>
      Number(await redis("EVAL", lua, String(keys.length), ...keys, ...args.map(String))),
    );
  }, 30_000);
  afterAll(async () => {
    if (container) await exec("docker", ["stop", container]);
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("admits two parallel questions, deduplicates retries and isolates accounts", async () => {
    vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-16T12:00:00Z"));
    const reserve = (id: string) => freeChatAllowance("first", "reserve", id);
    expect((await Promise.all([reserve("a"), reserve("b")])).sort()).toEqual([0, 1]);
    expect(await reserve("a")).toBe(-2);
    expect(await reserve("c")).toBe(-1);
    expect(await freeChatAllowance("first", "commit", "a")).toBe(0);
    expect(await freeChatAllowance("first", "release", "a")).toBe(-2);
    expect(await freeChatAllowance("first", "release", "b")).toBe(1);
    expect(await reserve("b")).toBe(0);
    expect(await freeChatAllowance("first", "commit", "b")).toBe(0);
    expect(await freeChatAllowance("first", "commit", "b")).toBe(-2);
    expect(await reserve("c")).toBe(-1);
    expect(await freeChatAllowance("second", "read")).toBe(2);
  });

  it("expires abandoned holds and charges late replies to the original UTC day", async () => {
    const started = Date.parse("2026-12-17T23:59:59Z");
    const clock = vi.spyOn(Date, "now").mockReturnValue(started);
    expect(await freeChatAllowance("late", "reserve", "a")).toBe(1);
    expect(await freeChatAllowance("late", "reserve", "b")).toBe(0);
    clock.mockReturnValue(started + 2000);
    expect(await freeChatAllowance("late", "commit", "a", started)).toBe(0);
    expect(await freeChatAllowance("late", "read")).toBe(2);
    clock.mockReturnValue(started + 90_001);
    expect(await freeChatAllowance("late", "commit", "b", started)).toBe(-2);
    expect(await freeChatAllowance("late", "read", "", started)).toBe(1);
  });

  it("bounds released attempts without consuming another account’s share", async () => {
    vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-20T12:00:00Z"));
    for (let i = 0; i < 10; i++) {
      expect(await freeChatAllowance("alice", "reserve", String(i))).toBe(1);
      expect(await freeChatAllowance("alice", "release", String(i))).toBe(2);
    }
    expect(await freeChatAllowance("alice", "reserve", "over")).toBe(-2);
    expect(await redis("GET", "mydevstudio:free-chat:2026-12-20:global")).toBe("10");
    expect(await freeChatAllowance("bob", "reserve", "next")).toBe(1);
  });

  it("counts failed attempts toward the shared cap without charging the member", async () => {
    vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-19T12:00:00Z"));
    await redis("SET", "mydevstudio:free-chat:2026-12-19:global", "499");
    expect(await freeChatAllowance("alice", "reserve", "a")).toBe(1);
    expect(await freeChatAllowance("alice", "release", "a")).toBe(2);
    expect(await freeChatAllowance("bob", "reserve", "b")).toBe(-2);
    expect(await freeChatAllowance("bob", "read")).toBe(2);
  });
});
