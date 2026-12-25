import { beforeEach, describe, expect, it, vi } from "vitest";

import { authPost } from "./auth-handlers";

const mock = vi.hoisted(() => ({
  auth: {
    getUser: vi.fn(),
    signInWithOAuth: vi.fn(),
    signInWithPassword: vi.fn(),
    signOut: vi.fn(),
  },
  limit: vi.fn(),
  provision: vi.fn(),
}));
vi.mock(import("."), () => ({ createClient: async () => ({ auth: mock.auth }) }) as any);
vi.mock(
  import("@/env"),
  () => ({ env: { MYDEVPORTFOLIO_ORIGIN: "http://127.0.0.1:3002" } }) as any,
);
vi.mock(import("@internal/lib/services/rate-limits"), () => ({ allowPasswordSignIn: mock.limit }));
vi.mock(import("@internal/lib/services/profile"), () => ({
  ProfileAccessError: class extends Error {},
  requireUserProfileWorkspace: mock.provision,
}));

const origin = "http://127.0.0.1:3002";
function request(from = origin) {
  return new Request("http://localhost:3002/auth/session?next=//elsewhere.test", {
    body: JSON.stringify({ email: "Alex@example.test", password: "example" }),
    headers: { host: "127.0.0.1:3002", origin: from },
    method: "POST",
  });
}

describe("authentication mutations", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mock.auth.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "2026-01-01", id: "owner" } },
    });
    mock.auth.signInWithPassword.mockResolvedValue({ error: null });
    mock.auth.signOut.mockResolvedValue({ error: null });
    mock.limit.mockResolvedValue(true);
  });

  it("rejects cross-origin calls before sign-in, provider redirects or logout", async () => {
    for (const action of ["signIn", "google", "signOut"] as const) {
      expect((await authPost(request("http://127.0.0.1:3001"), action)).status).toBe(403);
    }
    expect(mock.auth.signInWithPassword).not.toHaveBeenCalled();
    expect(mock.auth.signInWithOAuth).not.toHaveBeenCalled();
    expect(mock.auth.signOut).not.toHaveBeenCalled();
  });

  it("checks attempts and verifies the owner before allowing password sign-in", async () => {
    const response = await authPost(request(), "signIn");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(mock.limit).toHaveBeenCalledWith("unknown", "alex@example.test");
    expect(mock.provision).toHaveBeenCalledWith({ auth: mock.auth });
  });

  it("stops rate-limited credentials before authentication", async () => {
    mock.limit.mockResolvedValue(false);
    expect((await authPost(request(), "signIn")).status).toBe(401);
    expect(mock.auth.signInWithPassword).not.toHaveBeenCalled();
  });

  it("uses the configured callback for Google and never carries an arbitrary return URL", async () => {
    mock.auth.signInWithOAuth.mockResolvedValue({
      data: { url: "https://identity.example.test/google" },
    });
    const response = await authPost(request(), "google");
    expect(response.status).toBe(303);
    expect(mock.auth.signInWithOAuth).toHaveBeenCalledWith(
      expect.objectContaining({
        options: expect.objectContaining({ redirectTo: `${origin}/auth/callback` }),
      }),
    );
  });

  it("signs out only the authoring session", async () => {
    expect((await authPost(request(), "signOut")).status).toBe(200);
    expect(mock.auth.signOut).toHaveBeenCalledWith({ scope: "local" });
  });
});
