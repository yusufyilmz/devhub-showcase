import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  managedPortfolioWorkspace: vi.fn(async () => ({ readProfile: mocks.managedRead })),
  managedRead: vi.fn(async () => ({ id: "managed-1", profile: {} })),
  ownRead: vi.fn(async () => ({ id: "main", profile: {}, revision: 1 })),
  readPublicProfile: vi.fn(async () => ({ public: true })),
  requirePortfolioAdmin: vi.fn(async () => ({ user: { id: "admin" } })),
  saveManaged: vi.fn(async () => ({ id: "managed-1", revision: 2 })),
  saveOwn: vi.fn(async () => ({ id: "main", revision: 2 })),
  workspace: vi.fn(async () => ({
    readProfile: mocks.ownRead,
    service: { save: mocks.saveOwn },
    user: { id: "confirmed-user" },
  })),
}));

vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("@internal/lib/services/managed-portfolios", () => ({
  managedPortfolioWorkspace: mocks.managedPortfolioWorkspace,
  requirePortfolioAdmin: mocks.requirePortfolioAdmin,
  saveManaged: mocks.saveManaged,
}));
vi.mock("@internal/lib/services/published-profile", () => ({
  readPublicProfile: mocks.readPublicProfile,
}));

import {
  ProfileAccessError,
  ProfileConflictError,
  ProfileUsernameError,
} from "@internal/lib/services/profile";

import { readProfileKnowledge, readProfileStatus, saveProfile } from "./profile-save";

const input = { profile: { name: "Ada" }, revision: 1 };

describe("profile save service", () => {
  beforeEach(() => vi.clearAllMocks());

  it("requires a confirmed workspace before saving", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    expect(await saveProfile(undefined, input)).toMatchObject({ ok: false, status: 403 });
    expect(mocks.saveOwn).not.toHaveBeenCalled();
  });

  it("rejects an oversized profile before it reaches storage", async () => {
    const big = { profile: { name: "x".repeat(250_001) }, revision: 1 };
    expect(await saveProfile(undefined, big)).toMatchObject({ ok: false, status: 413 });
    expect(mocks.saveOwn).not.toHaveBeenCalled();
  });

  it("returns field validation errors as a 400 result", async () => {
    const { ZodError } = await import("zod");
    mocks.saveOwn.mockRejectedValueOnce(
      new ZodError([{ code: "custom", message: "Required", path: ["name"] }]),
    );
    expect(await saveProfile(undefined, input)).toMatchObject({
      error: "name: Required",
      ok: false,
      status: 400,
    });
  });

  it("maps a stale revision to a 409 result", async () => {
    mocks.saveOwn.mockRejectedValueOnce(new ProfileConflictError());
    expect(await saveProfile(undefined, input)).toMatchObject({ ok: false, status: 409 });
  });

  it("maps a taken username to a 409 result", async () => {
    mocks.saveOwn.mockRejectedValueOnce(new ProfileUsernameError());
    expect(await saveProfile(undefined, input)).toMatchObject({ ok: false, status: 409 });
  });

  it("saves under the confirmed user and ignores any owner id in the input", async () => {
    const result = await saveProfile(undefined, { ...input, userId: "someone-else" });
    expect(result).toMatchObject({ ok: true, snapshot: { id: "main", revision: 2 } });
    expect(mocks.saveOwn).toHaveBeenCalledExactlyOnceWith("confirmed-user", {
      ...input,
      userId: "someone-else",
    });
  });

  it("requires portfolio admin access for a managed profile", async () => {
    mocks.requirePortfolioAdmin.mockRejectedValueOnce(new ProfileAccessError());
    expect(await saveProfile("managed-1", input)).toMatchObject({ ok: false, status: 403 });
    expect(mocks.saveManaged).not.toHaveBeenCalled();
  });

  it("saves a managed profile only through the managed id it was given", async () => {
    expect(await saveProfile("managed-1", input)).toMatchObject({ ok: true });
    expect(mocks.saveManaged).toHaveBeenCalledExactlyOnceWith("managed-1", input);
    expect(mocks.saveOwn).not.toHaveBeenCalled();
  });
});

describe("profile knowledge read", () => {
  beforeEach(() => vi.clearAllMocks());

  it("returns the confirmed user's draft with its published snapshot", async () => {
    expect(await readProfileKnowledge()).toMatchObject({
      ok: true,
      snapshot: { id: "main", publishedSnapshot: { public: true } },
    });
    expect(mocks.readPublicProfile).toHaveBeenCalledExactlyOnceWith("main");
  });

  it("reads a managed portfolio only through the managed lookup", async () => {
    expect(await readProfileKnowledge("managed-1")).toMatchObject({ ok: true });
    expect(mocks.managedPortfolioWorkspace).toHaveBeenCalledExactlyOnceWith("managed-1");
    expect(mocks.workspace).not.toHaveBeenCalled();
  });

  it("fails signed-out reads without loading anything", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    expect(await readProfileKnowledge()).toMatchObject({ ok: false, status: 403 });
    expect(mocks.ownRead).not.toHaveBeenCalled();
  });
});

describe("profile status read", () => {
  beforeEach(() => vi.clearAllMocks());

  it("returns only the id and visibility of the confirmed user's profile", async () => {
    expect(await readProfileStatus()).toEqual({
      ok: true,
      profile: { id: "main", isPublic: false },
    });
    expect(mocks.readPublicProfile).not.toHaveBeenCalled();
  });

  it("fails signed-out reads without loading anything", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    expect(await readProfileStatus()).toMatchObject({ ok: false, status: 403 });
    expect(mocks.ownRead).not.toHaveBeenCalled();
  });
});
