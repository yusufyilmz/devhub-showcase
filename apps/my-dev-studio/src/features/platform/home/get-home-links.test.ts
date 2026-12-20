import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  eq: vi.fn(),
  from: vi.fn(),
  getUser: vi.fn(),
  maybeSingle: vi.fn(),
  publicProfile: vi.fn(),
  select: vi.fn(),
}));
vi.mock("@mydevstudio/services/auth/server", () => ({
  createClient: async () => ({
    auth: { getUser: mocks.getUser },
    from: mocks.from,
  }),
}));
vi.mock("@internal/lib/services/published-profile", () => ({
  readPublicProfile: mocks.publicProfile,
}));

import {
  getHomeAction,
  getHomeExample,
  getHomeSession,
} from "@/features/platform/home/get-home-links";

describe("HomeLinks", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getUser.mockResolvedValue({ data: { user: null }, error: null });
    mocks.from.mockReturnValue({ select: mocks.select });
    mocks.select.mockReturnValue({ eq: mocks.eq });
    mocks.eq.mockReturnValue({ maybeSingle: mocks.maybeSingle });
    mocks.maybeSingle.mockResolvedValue({
      data: { username: "alice" },
      error: null,
    });
  });
  it("offers sign in to a visitor without looking up or creating a portfolio", async () => {
    expect(await getHomeAction()).toEqual({
      href: "/login",
      label: "Create your portfolio",
      signedIn: false,
    });
    expect(mocks.from).not.toHaveBeenCalled();
  });
  it("shares an administrator check with server callers", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: "alice-id" } },
      error: null,
    });
    const { action, isPortfolioAdmin } = await getHomeSession();
    expect(action).toEqual({
      href: "/alice/edit",
      label: "Open your studio",
      signedIn: true,
      username: "alice",
    });
    expect(isPortfolioAdmin).toBeTypeOf("function");
    expect(mocks.getUser).toHaveBeenCalledTimes(1);
    expect(mocks.eq).toHaveBeenCalledWith("owner_id", "alice-id");
    expect(action).not.toHaveProperty("client");
  });

  it("does not check administrator access for a guest", async () => {
    expect(await getHomeSession()).toEqual({
      action: { href: "/login", label: "Create your portfolio", signedIn: false },
      isPortfolioAdmin: null,
    });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("uses only the verified UUID to find the current account editor", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: "alice-id" } },
      error: null,
    });
    expect((await getHomeAction()).href).toBe("/alice/edit");
    expect(mocks.select).toHaveBeenCalledWith("username");
    expect(mocks.eq).toHaveBeenCalledWith("owner_id", "alice-id");
  });
  it("does not use an unconfirmed session or an errored identity", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: null, id: "alice" } },
      error: null,
    });
    expect((await getHomeAction()).signedIn).toBe(false);
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: "alice" } },
      error: new Error("invalid token"),
    });
    expect((await getHomeAction()).signedIn).toBe(false);
    expect(mocks.from).not.toHaveBeenCalled();
  });
  it("uses the studio entry for an existing session without a workspace and handles setup outages", async () => {
    mocks.getUser.mockResolvedValue({
      data: { user: { email_confirmed_at: "today", id: "alice-id" } },
      error: null,
    });
    mocks.maybeSingle.mockResolvedValue({ data: null, error: null });
    expect((await getHomeAction()).href).toBe("/studio");
    mocks.getUser.mockRejectedValue(new Error("unavailable"));
    expect((await getHomeAction()).href).toBe("/login");
  });
  it("offers an example only when the main portfolio is public and uses its current username", async () => {
    mocks.publicProfile.mockResolvedValue({ username: "renamed-owner" });
    expect(await getHomeExample()).toBe("/renamed-owner");
    mocks.publicProfile.mockResolvedValue(null);
    expect(await getHomeExample()).toBeNull();
    mocks.publicProfile.mockRejectedValue(new Error("private or unavailable"));
    expect(await getHomeExample()).toBeNull();
  });
});
