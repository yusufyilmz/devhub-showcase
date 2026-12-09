import { cookies } from "next/headers";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { supabaseServer } from "@shared/mezatonline-lib/db/server";

import { signIn, signInWithGoogle } from "../../app/[locale]/actions";
import { GET } from "../../app/[locale]/auth/callback/route";

vi.mock("next/headers", () => ({ cookies: vi.fn() }));
vi.mock("@shared/mezatonline-lib/db/server", () => ({ supabaseServer: vi.fn() }));

describe("pilot password sign-in", () => {
  const form = new FormData();
  form.set("email", "buyer@example.test");
  form.set("password", "test-password");
  form.set("lot", "clock");

  beforeEach(() => vi.clearAllMocks());

  it("asks the account owner to confirm their email", async () => {
    const signOut = vi.fn();
    vi.mocked(supabaseServer).mockResolvedValue({
      auth: {
        signInWithPassword: vi.fn().mockResolvedValue({ error: { code: "email_not_confirmed" } }),
        signOut,
      },
    });
    await expect(signIn({}, form)).resolves.toEqual({
      message: "Confirm your email before signing in.",
      status: "error",
    });
    expect(signOut).not.toHaveBeenCalled();
  });

  it("clears an unexpected unverified session even when the provider grants it", async () => {
    const signOut = vi.fn().mockResolvedValue({ error: null });
    vi.mocked(supabaseServer).mockResolvedValue({
      auth: {
        signInWithPassword: vi.fn().mockResolvedValue({ data: { user: {} }, error: null }),
        signOut,
      },
    });
    await expect(signIn({}, form)).resolves.toMatchObject({ status: "error" });
    expect(signOut).toHaveBeenCalledWith({ scope: "local" });
  });
});

describe("pilot sign-in callback", () => {
  const verified = {
    data: { session: {}, user: { email_confirmed_at: "confirmed" } },
    error: null,
  };
  const store = { get: vi.fn().mockReturnValue({ value: "vintage-clock" }), set: vi.fn() };
  const verifyOtp = vi.fn().mockResolvedValue(verified);
  const exchangeCodeForSession = vi.fn().mockResolvedValue(verified);
  const signOut = vi.fn().mockResolvedValue({ error: null });

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(cookies).mockResolvedValue(store);
    vi.mocked(supabaseServer).mockResolvedValue({
      auth: { exchangeCodeForSession, signOut, verifyOtp },
    });
  });

  function callback(query) {
    return GET(new Request(`https://example.test/tr/auth/callback?${query}`), {
      params: Promise.resolve({ locale: "tr" }),
    });
  }

  it("exchanges the Google code and returns to the selected lot", async () => {
    const response = await callback("code=valid-code&next=https://external.example");
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/tr?lot=vintage-clock");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(exchangeCodeForSession).toHaveBeenCalledWith("valid-code");
    expect(store.set).toHaveBeenCalledWith("mezatonline_oauth_lot", "", {
      maxAge: 0,
      path: "/tr/auth/callback",
    });
  });

  it("verifies an invitation and does not carry over a previous OAuth lot", async () => {
    const response = await callback("token_hash=invite-token&type=invite");
    expect(response.headers.get("location")).toBe("/tr?lot=clock");
    expect(verifyOtp).toHaveBeenCalledWith({ token_hash: "invite-token", type: "invite" });
  });

  it("rejects unrelated OTP types and ambiguous credentials", async () => {
    for (const query of [
      "token_hash=token&type=recovery",
      "code=code&token_hash=token&type=invite",
    ]) {
      const response = await callback(query);
      expect(response.headers.get("location")).toBe("/tr/sign-in?lot=vintage-clock&auth=failed");
    }
    expect(verifyOtp).not.toHaveBeenCalled();
    expect(exchangeCodeForSession).not.toHaveBeenCalled();
  });

  it("clears a callback session if the provider returns an unconfirmed user", async () => {
    exchangeCodeForSession.mockResolvedValueOnce({ data: { session: {}, user: {} }, error: null });
    const response = await callback("code=valid-code");
    expect(response.headers.get("location")).toBe("/tr/sign-in?lot=vintage-clock&auth=failed");
    expect(signOut).toHaveBeenCalledWith({ scope: "local" });
  });

  it("starts Google only with the configured origin and a scoped lot cookie", async () => {
    const signInWithOAuth = vi
      .fn()
      .mockResolvedValue({ data: { url: "https://auth.example.test/authorize" }, error: null });
    vi.mocked(supabaseServer).mockResolvedValue({ auth: { signInWithOAuth } });
    vi.stubEnv("MEZATONLINE_AUTH_ORIGIN", "https://mezatonline.example.test");
    const form = new FormData();
    form.set("locale", "tr");
    form.set("lot", "vintage-clock");
    try {
      await expect(signInWithGoogle(form)).rejects.toMatchObject({
        digest: expect.stringContaining("https://auth.example.test/authorize"),
      });
      expect(signInWithOAuth).toHaveBeenCalledWith({
        options: { redirectTo: "https://mezatonline.example.test/tr/auth/callback" },
        provider: "google",
      });
      expect(store.set).toHaveBeenCalledWith("mezatonline_oauth_lot", "vintage-clock", {
        httpOnly: true,
        maxAge: 600,
        path: "/tr/auth/callback",
        sameSite: "lax",
        secure: true,
      });
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
