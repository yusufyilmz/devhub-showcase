import { afterEach, describe, expect, it, vi } from "vitest";

import { clientAddress } from "./client-address";

vi.mock("@/env", () => ({ env: process.env }));

describe("client address", () => {
  afterEach(() => vi.unstubAllEnvs());
  it("uses a single platform address only on a trusted deployment", () => {
    const headers = new Headers({
      "x-forwarded-for": "192.0.2.1",
      "x-vercel-forwarded-for": "2001:0db8::1",
    });
    vi.stubEnv("VERCEL_ENV", "");
    expect(clientAddress(headers)).toBe("unknown");
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(clientAddress(headers)).toBe("2001:db8::1");
    headers.set("x-vercel-forwarded-for", "192.0.2.1, 192.0.2.2");
    expect(clientAddress(headers)).toBe("unknown");
    headers.set("x-vercel-forwarded-for", "not an address");
    expect(clientAddress(headers)).toBe("unknown");
  });
});
