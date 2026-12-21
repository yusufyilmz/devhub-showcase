import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  clientId: vi.fn(() => "example-client.apps.googleusercontent.com" as string | null),
  read: vi.fn(async () => ({ about: "Fictional bio" })),
  workspace: vi.fn(async () => ({ user: { id: "confirmed-user" } })),
}));

vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("@/features/pageforge/portfolios/google-import/get-google-profile", () => ({
  googleProfileClientId: mocks.clientId,
}));
vi.mock("@internal/lib/services/google-profile", () => ({ readGoogleProfile: mocks.read }));

import { ProfileAccessError } from "@internal/lib/services/profile";

import { googleProfileSetup, importGoogleProfile } from "./google-profile";

const token = "ya29.fictional-token-value";
const input = { categories: ["basic"], token };

describe("Google profile setup", () => {
  beforeEach(() => vi.clearAllMocks());

  it("reports the configured client id to a confirmed user", async () => {
    expect(await googleProfileSetup()).toEqual({
      clientId: "example-client.apps.googleusercontent.com",
      enabled: true,
      ok: true,
    });
  });

  it("reports import as disabled when no client id is configured", async () => {
    mocks.clientId.mockReturnValueOnce(null);
    expect(await googleProfileSetup()).toEqual({ clientId: null, enabled: false, ok: true });
  });

  it("requires a confirmed workspace", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    expect(await googleProfileSetup()).toMatchObject({ ok: false, status: 403 });
  });
});

describe("Google profile import", () => {
  beforeEach(() => vi.clearAllMocks());

  it("requires a confirmed workspace before reading Google", async () => {
    mocks.workspace.mockRejectedValueOnce(new ProfileAccessError());
    expect(await importGoogleProfile(input)).toMatchObject({ ok: false, status: 403 });
    expect(mocks.read).not.toHaveBeenCalled();
  });

  it("stays unavailable without a configured client id", async () => {
    mocks.clientId.mockReturnValueOnce(null);
    expect(await importGoogleProfile(input)).toMatchObject({ ok: false, status: 503 });
    expect(mocks.read).not.toHaveBeenCalled();
  });

  it("rejects unknown fields and empty category lists before calling Google", async () => {
    expect(await importGoogleProfile({ ...input, owner: "someone-else" })).toMatchObject({
      ok: false,
      status: 400,
    });
    expect(await importGoogleProfile({ categories: [], token })).toMatchObject({
      ok: false,
      status: 400,
    });
    expect(mocks.read).not.toHaveBeenCalled();
  });

  it("rejects an oversized request before calling Google", async () => {
    const big = { categories: ["basic"], token: `${token}${"a".repeat(12_000)}` };
    expect(await importGoogleProfile(big)).toMatchObject({ ok: false, status: 413 });
    expect(mocks.read).not.toHaveBeenCalled();
  });

  it("returns the review for the signed-in user only", async () => {
    expect(await importGoogleProfile(input)).toEqual({
      ok: true,
      review: { about: "Fictional bio" },
    });
    expect(mocks.read).toHaveBeenCalledExactlyOnceWith(token, ["basic"], expect.any(AbortSignal));
  });

  it("maps an upstream failure to a 503 result that does not echo the token", async () => {
    mocks.read.mockRejectedValueOnce(new Error(`failed for ${token}`));
    const result = await importGoogleProfile(input);
    expect(result).toMatchObject({ ok: false, status: 503 });
    expect(JSON.stringify(result)).not.toContain(token);
  });
});
