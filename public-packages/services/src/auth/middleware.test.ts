import { NextRequest } from "next/server.js";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { updateSession } from "./middleware.ts";

const { createServerClient, getClaims } = vi.hoisted(() => ({
  createServerClient: vi.fn(),
  getClaims: vi.fn(),
}));

vi.mock("@supabase/ssr", () => ({ createServerClient }));

describe("updateSession", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("passes through without a configured provider", async () => {
    const response = await updateSession(new NextRequest("https://example.test/"), {});
    expect(response.headers.get("x-middleware-next")).toBe("1");
    expect(createServerClient).not.toHaveBeenCalled();
  });

  it("uses the host's public key and forwards refreshed cookies to the request and response", async () => {
    const request = new NextRequest("https://example.test/");
    request.cookies.set("session", "previous");
    createServerClient.mockImplementation((_url, _key, { cookies }) => {
      getClaims.mockImplementation(async () => {
        expect(cookies.getAll()).toContainEqual({ name: "session", value: "previous" });
        cookies.setAll([{ name: "session", options: { httpOnly: true }, value: "refreshed" }], {
          "cache-control": "private, no-cache, no-store, must-revalidate, max-age=0",
        });
      });
      return { auth: { getClaims } };
    });
    const response = await updateSession(request, {
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "public-test-key",
      NEXT_PUBLIC_SUPABASE_URL: "https://provider.test",
    });
    expect(createServerClient).toHaveBeenCalledWith(
      "https://provider.test",
      "public-test-key",
      expect.objectContaining({ cookieOptions: { secure: true }, cookies: expect.any(Object) }),
    );
    expect(getClaims).toHaveBeenCalledOnce();
    expect(request.cookies.get("session")?.value).toBe("refreshed");
    expect(response.cookies.get("session")).toMatchObject({ httpOnly: true, value: "refreshed" });
    expect(response.headers.get("cache-control")).toBe(
      "private, no-cache, no-store, must-revalidate, max-age=0",
    );
  });
});
