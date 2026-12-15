import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  cookieSet: vi.fn(),
  headers: new Map<string, string>(),
  unlock: vi.fn(),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({ set: mocks.cookieSet }),
  headers: async () => new Headers(Object.fromEntries(mocks.headers)),
}));
vi.mock("@shared/lib/services/portfolio-unlock", () => ({ unlockPortfolio: mocks.unlock }));
vi.mock("@/features/portfolios/public/get-access-session", () => ({
  portfolioAccessConfiguration: vi.fn(),
}));
vi.mock("@/env", () => ({ env: { NODE_ENV: "production" } }));

import { unlockPortfolioAction } from "./actions";

describe("unlockPortfolioAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.headers.clear();
    mocks.headers.set("origin", "https://example.test");
    mocks.headers.set("x-forwarded-for", "192.0.2.5, 10.0.0.1");
  });

  it("refuses a request with no Origin header before any password check", async () => {
    mocks.headers.delete("origin");
    expect(await unlockPortfolioAction("alice", "secret")).toEqual({
      error: "Could not unlock this portfolio.",
      ok: false,
    });
    expect(mocks.unlock).not.toHaveBeenCalled();
    expect(mocks.cookieSet).not.toHaveBeenCalled();
  });

  it("sets no cookie when the password is wrong", async () => {
    mocks.unlock.mockResolvedValue({
      error: "Could not unlock this portfolio.",
      ok: false,
      status: 403,
    });
    expect((await unlockPortfolioAction("alice", "wrong")).ok).toBe(false);
    expect(mocks.cookieSet).not.toHaveBeenCalled();
  });

  it("uses the first forwarded address and sets an HttpOnly, portfolio-bound grant", async () => {
    mocks.unlock.mockResolvedValue({ id: "profile-1", ok: true, secret: "s", version: "3" });
    expect(await unlockPortfolioAction("alice", "right")).toEqual({ ok: true });
    expect(mocks.unlock).toHaveBeenCalledWith(
      expect.objectContaining({
        address: "192.0.2.5",
        raw: JSON.stringify({ password: "right" }),
        username: "alice",
      }),
    );
    const [name, value, options] = mocks.cookieSet.mock.calls[0] as [
      string,
      string,
      Record<string, unknown>,
    ];
    expect(name).toBeTruthy();
    expect(value).not.toContain("right");
    expect(options).toMatchObject({
      httpOnly: true,
      maxAge: 3600,
      path: "/",
      sameSite: "lax",
      secure: true,
    });
  });
});
