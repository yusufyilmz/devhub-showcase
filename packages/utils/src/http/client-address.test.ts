import { describe, expect, it } from "vitest";

import { clientAddress } from "./client-address";

describe("client address", () => {
  it("uses a single platform address only on a trusted deployment", () => {
    const headers = new Headers({
      "x-forwarded-for": "192.0.2.1",
      "x-vercel-forwarded-for": "2001:0db8::1",
    });
    expect(clientAddress(headers, false)).toBe("unknown");
    expect(clientAddress(headers, true)).toBe("2001:db8::1");
    headers.set("x-vercel-forwarded-for", "192.0.2.1, 192.0.2.2");
    expect(clientAddress(headers, true)).toBe("unknown");
    headers.set("x-vercel-forwarded-for", "not an address");
    expect(clientAddress(headers, true)).toBe("unknown");
  });
});
