import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfileAccessError } from "@internal/lib/services/profile";

const mocks = vi.hoisted(() => ({
  eq: vi.fn(),
  from: vi.fn(),
  managed: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("@internal/lib/services/managed-portfolios", () => ({
  managedPortfolioWorkspace: mocks.managed,
}));

import { mockProfileWorkspace } from "@/features/auth/services/workspace-fixture";

import { listProfileHistory, readProfileRevision } from "./profile-history";

describe("revision history service", () => {
  beforeEach(async () => {
    vi.resetAllMocks();
    const chain = {
      eq: mocks.eq,
      limit: async () => ({ data: [], error: null }),
      maybeSingle: async () => ({ data: null, error: null }),
      order: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
    };
    mocks.eq.mockReturnValue(chain);
    mocks.from.mockReturnValue(chain);
    const context = await mockProfileWorkspace(
      async () => ({ id: "authorized-managed", revision: 4 }),
      { from: mocks.from },
    );
    mocks.managed.mockResolvedValue(context);
    mocks.workspace.mockResolvedValue(context);
  });

  it("lists history scoped to the current authorized managed repository", async () => {
    await expect(listProfileHistory("record")).resolves.toMatchObject({
      currentRevision: 4,
      ok: true,
      retention: { count: 20, days: 90 },
    });
    expect(mocks.managed).toHaveBeenCalledWith("record");
    expect(mocks.eq).toHaveBeenCalledWith("profile_id", "authorized-managed");
    expect(mocks.workspace).not.toHaveBeenCalled();
  });

  it("uses the signed-in owner's workspace when no managed id is given", async () => {
    await listProfileHistory();
    expect(mocks.workspace).toHaveBeenCalled();
    expect(mocks.managed).not.toHaveBeenCalled();
  });

  it("denies a former manager before reading history", async () => {
    mocks.managed.mockRejectedValue(new ProfileAccessError());

    await expect(listProfileHistory("record")).resolves.toEqual({
      error: "Sign in to inspect your saved revisions.",
      ok: false,
    });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("rejects a malformed revision number before querying storage", async () => {
    await expect(readProfileRevision("1; drop", "record")).resolves.toEqual({
      error: "Invalid revision.",
      ok: false,
    });
    expect(mocks.from).not.toHaveBeenCalled();
  });

  it("reports a missing or expired revision without reading another profile", async () => {
    await expect(readProfileRevision("3", "record")).resolves.toEqual({
      error: "Revision missing or expired.",
      ok: false,
    });
    expect(mocks.eq).toHaveBeenCalledWith("profile_id", "authorized-managed");
    expect(mocks.eq).toHaveBeenCalledWith("revision", 3);
  });
});
