import { beforeEach, describe, expect, it, vi } from "vitest";

import { GET } from "./route";

const mock = vi.hoisted(() => ({
  auth: { exchangeCodeForSession: vi.fn(), getUser: vi.fn(), signOut: vi.fn() },
  layout: vi.fn(),
  provision: vi.fn(),
}));
vi.mock(
  import("next/headers"),
  () =>
    ({
      cookies: async () => ({ delete: vi.fn(), get: mock.layout }),
    }) as any,
);
vi.mock(
  import("@supabase/ssr"),
  () => ({ createServerClient: () => ({ auth: mock.auth }) }) as any,
);
vi.mock(import("@internal/lib/services/profile"), () => ({
  ProfileAccessError: class extends Error {},
  requireUserProfileWorkspace: mock.provision,
}));
vi.mock(
  import("@/env"),
  () =>
    ({
      env: {
        MYDEVPORTFOLIO_ORIGIN: "https://author.example.test",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "fixture",
        NEXT_PUBLIC_SUPABASE_URL: "https://identity.example.test",
      },
    }) as any,
);

const callback = "https://author.example.test/auth/callback";

describe("portfolio Google callback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mock.auth.exchangeCodeForSession.mockResolvedValue({ error: null });
    mock.auth.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "2026-01-01", id: "owner" } },
    });
    mock.layout.mockReturnValue({ value: "designer" });
  });

  it("only resumes the configured app with the approved setup intent", async () => {
    const response = await GET(new Request(`${callback}?code=fixture&next=//elsewhere.test`));
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe(
      "https://author.example.test/start?layout=designer",
    );
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(mock.provision).toHaveBeenCalledWith({ auth: mock.auth });
  });

  it("rejects foreign callback hosts before exchanging a code", async () => {
    const response = await GET(new Request("https://elsewhere.test/auth/callback?code=fixture"));
    expect(response.status).toBe(403);
    expect(mock.auth.exchangeCodeForSession).not.toHaveBeenCalled();
  });

  it("returns cancelled sign-in to the local retry page", async () => {
    mock.layout.mockReturnValue({ value: "//elsewhere.test" });
    const response = await GET(new Request(`${callback}?error=cancelled`));
    expect(response.headers.get("location")).toBe(
      "https://author.example.test/login?error=google_failed",
    );
    expect(mock.provision).not.toHaveBeenCalled();
  });

  it("does not provision an unverified user and clears the local session", async () => {
    mock.auth.getUser.mockResolvedValue({ data: { user: { id: "unconfirmed" } } });
    const response = await GET(new Request(`${callback}?code=fixture`));
    expect(response.headers.get("location")).toBe(
      "https://author.example.test/login?layout=designer&error=not_owner",
    );
    expect(mock.provision).not.toHaveBeenCalled();
    expect(mock.auth.signOut).toHaveBeenCalledWith({ scope: "local" });
  });
});
