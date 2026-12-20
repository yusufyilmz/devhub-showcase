import { describe, expect, it, vi } from "vitest";

const { pino } = vi.hoisted(() => ({ pino: vi.fn() }));

vi.mock("pino", () => ({ default: pino }));
vi.mock("@internal/config/env", () => ({
  env: { APPLICATION_NAME: "test", NODE_ENV: "development" },
}));

describe("server logger", () => {
  it("keeps debug logging in development without starting a transport worker", async () => {
    await import("./index");

    expect(pino).toHaveBeenCalledOnce();
    const [options] = pino.mock.calls[0] ?? [];
    expect(options.level).toBe("debug");
    expect(options).not.toHaveProperty("transport");
  });
});
