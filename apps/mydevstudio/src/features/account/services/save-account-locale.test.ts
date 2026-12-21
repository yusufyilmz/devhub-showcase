import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  confirmed: vi.fn(),
  from: vi.fn(),
  refresh: vi.fn(),
  setCookie: vi.fn(),
  upsert: vi.fn(),
}));
vi.mock("@mydevstudio/services/auth", () => ({ requireConfirmedUser: mocks.confirmed }));
vi.mock("@mydevstudio/services/auth/server", () => ({
  createClient: async () => ({ from: mocks.from }),
}));
vi.mock("next/cache", () => ({ refresh: mocks.refresh }));
vi.mock("next/headers", () => ({ cookies: async () => ({ set: mocks.setCookie }) }));

import { saveAccountLocaleAction, saveStudioLocaleAction } from "./save-account-locale";

describe("account interface language", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.confirmed.mockResolvedValue({ id: "confirmed-owner" });
    mocks.from.mockReturnValue({ upsert: mocks.upsert });
    mocks.upsert.mockResolvedValue({ error: null });
  });

  it("saves only the confirmed account's interface preference and refreshes the current route", async () => {
    await expect(saveAccountLocaleAction("tr")).resolves.toEqual({ saved: true });
    expect(mocks.from).toHaveBeenCalledWith("studio_account_preferences");
    expect(mocks.upsert).toHaveBeenCalledWith([
      { key: "locale", user_id: "confirmed-owner", value: "tr" },
    ]);
    expect(mocks.setCookie).toHaveBeenCalledWith(
      "mydevstudio-locale",
      "tr",
      expect.objectContaining({ maxAge: 31536000, path: "/", sameSite: "lax" }),
    );
    expect(mocks.refresh).toHaveBeenCalledOnce();
  });

  it("rejects an unsupported locale before accessing storage", async () => {
    await expect(saveAccountLocaleAction("es")).resolves.toEqual({ error: "invalid" });
    expect(mocks.confirmed).not.toHaveBeenCalled();
    expect(mocks.upsert).not.toHaveBeenCalled();
  });

  it("does not write for an expired or unconfirmed session", async () => {
    mocks.confirmed.mockRejectedValue(new Error("Sign in required"));
    await expect(saveAccountLocaleAction("tr")).resolves.toEqual({ error: "signin" });
    expect(mocks.upsert).not.toHaveBeenCalled();
    expect(mocks.setCookie).not.toHaveBeenCalled();
  });

  it.each(["returned", "thrown"])(
    "reports a %s storage failure without changing the displayed locale",
    async (failure) => {
      if (failure === "returned")
        mocks.upsert.mockResolvedValue({ error: { message: "private detail" } });
      else mocks.upsert.mockRejectedValue(new Error("private detail"));
      await expect(saveAccountLocaleAction("tr")).resolves.toEqual({ error: "save" });
      expect(mocks.setCookie).not.toHaveBeenCalled();
      expect(mocks.refresh).not.toHaveBeenCalled();
    },
  );

  it("uses the submitted locale, never a submitted user identity or destination", async () => {
    const form = new FormData();
    form.set("locale", "tr");
    form.set("user_id", "another-owner");
    form.set("returnTo", "https://elsewhere.example");
    await expect(saveStudioLocaleAction({}, form)).resolves.toEqual({ saved: true });
    expect(mocks.upsert).toHaveBeenCalledWith([
      { key: "locale", user_id: "confirmed-owner", value: "tr" },
    ]);
    await expect(saveStudioLocaleAction({}, new FormData())).resolves.toEqual({ error: "invalid" });
  });
});
