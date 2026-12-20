import { NextRequest, NextResponse } from "next/server";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { env } from "@/env";

import { proxy } from "./proxy";

const mocks = vi.hoisted(() => ({ resolveHost: vi.fn(), updateSession: vi.fn() }));
vi.mock("@/env", () => ({ env: { PAGEFORGE_BUILDER: "true", PAGEFORGE_CUSTOM_DOMAINS: "true" } }));
vi.mock("@internal/lib/services/pageforge-domains", () => ({
  readPageForgeDomainRoute: mocks.resolveHost,
}));
vi.mock("@mydevstudio/services/auth/middleware", () => ({ updateSession: mocks.updateSession }));

describe("PageForge custom hostname routing", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.updateSession.mockImplementation(() => NextResponse.next());
  });

  it("rewrites a verified hostname into its site's published collection route", async () => {
    mocks.resolveHost.mockResolvedValueOnce({
      active: true,
      handle: "tenant-site",
      hostname: "shop.example.com",
    });
    const response = await proxy(
      new NextRequest("https://shop.example.com/journal/entry?tag=design"),
    );
    expect(response.headers.get("x-middleware-rewrite")).toBe(
      "https://shop.example.com/tenant-site/journal/entry?tag=design",
    );
    expect(mocks.updateSession).not.toHaveBeenCalled();
  });

  it("does not expose another site's resources or private Studio routes on a custom hostname", async () => {
    const result = { active: true, handle: "tenant-site", hostname: "shop.example.com" };
    mocks.resolveHost.mockResolvedValue(result);
    for (const path of ["/api/pageforge/media/other-site/asset", "/studio/sites/private-site"]) {
      const response = await proxy(new NextRequest(`https://shop.example.com${path}`));
      expect(response.status).toBe(404);
    }
    expect(mocks.updateSession).not.toHaveBeenCalled();
  });

  it("redirects a known inactive domain to the hosted route and rejects an unverified hostname", async () => {
    mocks.resolveHost.mockResolvedValueOnce({
      active: false,
      handle: "tenant-site",
      hostname: "shop.example.com",
    });
    const fallback = await proxy(new NextRequest("https://shop.example.com/about?tag=design"));
    expect(fallback.status).toBe(307);
    expect(new URL(fallback.headers.get("location") ?? "").pathname).toBe("/tenant-site/about");
    mocks.resolveHost.mockResolvedValueOnce(null);
    const unrelated = await proxy(
      new NextRequest("http://localhost:3001/", {
        headers: { host: "unverified.example.com" },
      }),
    );
    expect(unrelated.status).toBe(404);
  });

  it("leaves hosted routes in the existing session path", async () => {
    const request = new NextRequest("http://localhost:3001/studio/sites", {
      headers: { "x-profile-path": "/wrong" },
    });
    await proxy(request);
    expect(mocks.resolveHost).not.toHaveBeenCalled();
    expect(mocks.updateSession).toHaveBeenCalledWith(request, env);
    expect(request.headers.get("x-profile-path")).toBe("/studio/sites");
  });
});
