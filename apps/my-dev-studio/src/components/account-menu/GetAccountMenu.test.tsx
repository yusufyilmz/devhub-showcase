import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  adminStatus: vi.fn(),
  relay: vi.fn(),
  session: vi.fn(),
  trello: vi.fn(),
}));
vi.mock("@/features/platform/home/get-home-links", () => ({ getHomeSession: mocks.session }));
vi.mock("@/features/jobs/get-config", () => ({ jobAlertConfig: mocks.relay }));
vi.mock("@/features/trello/get-config", () => ({ trelloConfig: mocks.trello }));

import { getAccountMenu } from "@/components/account-menu/GetAccountMenu";

describe("account menu links", () => {
  const ownerAction = { href: "/owner/edit", label: "Open studio", signedIn: true };
  beforeEach(() => {
    mocks.adminStatus.mockReset().mockResolvedValue(false);
    mocks.session
      .mockReset()
      .mockResolvedValue({ action: ownerAction, isPortfolioAdmin: mocks.adminStatus });
    mocks.relay.mockReset().mockReturnValue(null);
    mocks.trello.mockReset().mockReturnValue(null);
  });

  it("offers Trello only to administrators with a configured connection", async () => {
    mocks.trello.mockReturnValue({});
    expect((await getAccountMenu({ action: ownerAction }))?.props.canAccessTrello).toBe(false);

    mocks.adminStatus.mockResolvedValue(true);
    expect((await getAccountMenu({ action: ownerAction }))?.props.canAccessTrello).toBe(true);

    mocks.trello.mockReturnValue(null);
    expect((await getAccountMenu({ action: ownerAction }))?.props.canAccessTrello).toBe(false);
  });

  it("keeps private navigation hidden from signed-out users without a session lookup", async () => {
    expect(
      await getAccountMenu({ action: { href: "/login", label: "Sign in", signedIn: false } }),
    ).toBeNull();
    expect(mocks.session).not.toHaveBeenCalled();
    expect(mocks.adminStatus).not.toHaveBeenCalled();
  });

  it("keeps private navigation hidden when the verified home session is a guest", async () => {
    mocks.session.mockResolvedValue({
      action: { href: "/login", label: "Sign in", signedIn: false },
      isPortfolioAdmin: null,
    });
    expect(await getAccountMenu({})).toBeNull();
    expect(mocks.adminStatus).not.toHaveBeenCalled();
  });

  it("loads administrator access from the verified session", async () => {
    mocks.adminStatus.mockResolvedValue(true);
    mocks.relay.mockReturnValue({ domain: "jobs.example.test" });
    const menu = await getAccountMenu({ action: ownerAction });
    expect(mocks.session).toHaveBeenCalledTimes(1);
    expect(mocks.adminStatus).toHaveBeenCalledExactlyOnceWith();
    expect(menu?.props).toMatchObject({
      canImportLinkedInAlerts: true,
      canManagePortfolios: true,
      studioHref: "/owner/edit",
    });
    expect(menu?.props.client).toBeUndefined();
  });

  it("fails closed on administrator status lookup errors", async () => {
    mocks.adminStatus.mockRejectedValue(new Error("unavailable"));
    const menu = await getAccountMenu({ action: ownerAction });
    expect(menu?.props.canManagePortfolios).toBe(false);
  });
});
