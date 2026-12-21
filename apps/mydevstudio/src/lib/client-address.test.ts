import { afterEach, describe, expect, it, vi } from "vitest";

import { clientAddress } from "./client-address";

vi.mock("@/env", () => ({ env: process.env }));

describe("client address", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("trusts the platform address only on Vercel preview and production", () => {
    const headers = new Headers({ "x-vercel-forwarded-for": "192.0.2.1" });
    vi.stubEnv("VERCEL_ENV", "");
    expect(clientAddress(headers)).toBe("unknown");
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(clientAddress(headers)).toBe("192.0.2.1");
    vi.stubEnv("VERCEL_ENV", "production");
    expect(clientAddress(headers)).toBe("192.0.2.1");
    vi.stubEnv("VERCEL_ENV", "development");
    expect(clientAddress(headers)).toBe("unknown");
  });
});
