import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  deleteCookie: vi.fn(),
  getUser: vi.fn(),
  headers: vi.fn(),
  oauth: vi.fn(),
  setCookie: vi.fn(),
}));
vi.mock("next/headers", () => ({
  cookies: async () => ({ delete: mocks.deleteCookie, set: mocks.setCookie }),
  headers: mocks.headers,
}));
vi.mock("next/navigation", () => ({
  redirect: (destination: string): never => {
    throw new Error(destination);
  },
}));
vi.mock("@/env", () => ({ env: process.env }));

const client = {
  auth: {
    getUser: mocks.getUser,
    signInWithOAuth: mocks.oauth,
  },
};
vi.mock("@mydevstudio/services/auth/server", () => ({
  createClient: async () => client,
}));

import { signInWithGoogle } from "./actions";

const origin = "https://studio.example";
const provider = "https://example.supabase.co/auth/v1/authorize?provider=google";

describe("Google sign-in action", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubEnv("GOOGLE_AUTH_ORIGIN", undefined);
    mocks.headers.mockResolvedValue(new Headers({ host: "studio.example", origin }));
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: "verified-user" } },
      error: null,
    });
    mocks.oauth.mockResolvedValue({
      data: {
        url: provider,
      },
      error: null,
    });
  });
  afterEach(() => vi.unstubAllEnvs());

  it("starts PKCE at a fixed callback and redirects to the provider", async () => {
    await expect(signInWithGoogle()).rejects.toThrow(provider);
    expect(mocks.oauth).toHaveBeenCalledWith({
      options: {
        queryParams: { prompt: "select_account" },
        redirectTo: `${origin}/auth/callback`,
        skipBrowserRedirect: true,
      },
      provider: "google",
    });
  });
  it("preserves an allowed creation path without changing the registered callback", async () => {
    await expect(signInWithGoogle("/studio/sites/new")).rejects.toThrow(provider);
    expect(mocks.setCookie).toHaveBeenCalledWith(
      "pageforge-create-return",
      "/studio/sites/new",
      expect.objectContaining({ httpOnly: true, sameSite: "lax", secure: true }),
    );
    await expect(signInWithGoogle("//other.example")).rejects.toThrow(provider);
    expect(mocks.setCookie).toHaveBeenCalledTimes(1);
  });
  it.each(["https://elsewhere.example", "null", ""])(
    "rejects a missing or mismatched origin: %s",
    async (requestOrigin) => {
      mocks.headers.mockResolvedValueOnce(
        new Headers({ host: "studio.example", origin: requestOrigin }),
      );
      await expect(signInWithGoogle()).rejects.toThrow("/login?error=google_failed");
      expect(mocks.oauth).not.toHaveBeenCalled();
    },
  );

  it("honors the configured Google origin", async () => {
    vi.stubEnv("GOOGLE_AUTH_ORIGIN", "https://production.example");
    await expect(signInWithGoogle()).rejects.toThrow("/login?error=google_failed");
    expect(mocks.oauth).not.toHaveBeenCalled();
  });

  it("handles provider setup errors without exposing details", async () => {
    mocks.oauth.mockRejectedValue(new Error("internal configuration"));
    await expect(signInWithGoogle()).rejects.toThrow("/login?error=google_failed");
  });
});
