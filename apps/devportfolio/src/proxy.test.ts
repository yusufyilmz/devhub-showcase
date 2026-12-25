import { NextRequest, NextResponse } from "next/server";

import { describe, expect, it, vi } from "vitest";

import { proxy } from "./proxy";

vi.mock(import("./lib/auth/session"), () => ({
  updateSession: async (request: NextRequest) => {
    const response = NextResponse.next({ request });
    response.cookies.set("refreshed", "yes");
    return response;
  },
}));

describe("interface language", () => {
  it.each([
    ["/tr", "tr"],
    ["/?lang=en", "en"],
    ["/start?lang=tr", "tr"],
  ])("persists %s without dropping session updates", async (path, locale) => {
    const request = new NextRequest(new URL(path, "http://127.0.0.1:3002"));
    const response = await proxy(request);
    expect(request.cookies.get("mvp-locale")?.value).toBe(locale);
    expect(response.cookies.get("mvp-locale")?.value).toBe(locale);
    expect(response.cookies.get("refreshed")?.value).toBe("yes");
  });
  it("ignores prefetches and unsupported languages", async () => {
    for (const [path, headers] of [
      ["/login?lang=fr", new Headers()],
      ["/tr", new Headers({ purpose: "prefetch" })],
    ] as const) {
      const result = await proxy(
        new NextRequest(new URL(path, "http://127.0.0.1:3002"), { headers }),
      );
      expect(result.cookies.has("mvp-locale")).toBe(false);
    }
  });
});
