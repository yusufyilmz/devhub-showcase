import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProfileAccessError } from "@internal/lib/services/profile";

const mocks = vi.hoisted(() => ({
  hash: vi.fn(),
  managed: vi.fn(),
  read: vi.fn(),
  reserve: vi.fn(),
  rpc: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("@internal/lib/services/managed-portfolios", () => ({
  managedPortfolioWorkspace: mocks.managed,
}));

vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({ rpc: mocks.reserve }),
}));
vi.mock("@internal/lib/services/portfolio-password", () => ({
  accessAttemptBucket: () => "bucket",
  hashPortfolioPassword: mocks.hash,
}));
vi.mock("@/features/pageforge/portfolios/public/get-access-session", () => ({
  portfolioAccessConfiguration: () => ({ secret: "test", url: "https://example.test" }),
}));

import { mockProfileWorkspace } from "@/features/auth/services/workspace-fixture";

import { changePublication } from "./publication";

describe("explicit publication authorization", () => {
  beforeEach(async () => {
    vi.resetAllMocks();
    mocks.rpc.mockResolvedValue({ data: 5, error: null });
    mocks.reserve.mockResolvedValue({ data: true, error: null });
    mocks.hash.mockResolvedValue("salted-digest");
    mocks.read.mockResolvedValue({
      id: "authorized-id",
      profile: { publicationVisibility: "password" },
      revision: 5,
    });
    const context = await mockProfileWorkspace(mocks.read, { rpc: mocks.rpc });
    mocks.workspace.mockResolvedValue(context);
    mocks.managed.mockResolvedValue(context);
  });

  it("uses the authorized workspace and rejects client-supplied identity fields", async () => {
    await expect(
      changePublication({ profile_id: "victim", publish: true, revision: 5 }),
    ).resolves.toEqual({ error: "Invalid publication request.", ok: false });
    expect(mocks.rpc).not.toHaveBeenCalled();

    await expect(changePublication({ publish: true, revision: 5 })).resolves.toEqual({
      isPublic: true,
      ok: true,
      revision: 5,
    });
    expect(mocks.rpc).toHaveBeenCalledWith("set_portfolio_publication", {
      expected_revision: 5,
      profile_id: "authorized-id",
      publish: true,
    });
    await expect(changePublication({ publish: true, revision: null })).resolves.toMatchObject({
      ok: false,
    });
  });

  it("requires the current manager check and preserves revision conflict errors", async () => {
    mocks.rpc.mockResolvedValue({ error: { code: "40001" } });
    await expect(changePublication({ publish: false, revision: 4 }, "managed-id")).resolves.toEqual(
      {
        error:
          "The saved revision or public URL changed. Refresh publication status before trying again.",
        ok: false,
      },
    );
    expect(mocks.managed).toHaveBeenCalledWith("managed-id");

    mocks.managed.mockRejectedValue(new ProfileAccessError());
    await expect(changePublication({ publish: true, revision: 5 }, "managed-id")).resolves.toEqual({
      error: "Publication access denied.",
      ok: false,
    });
    expect(mocks.rpc).toHaveBeenCalledTimes(1);
  });

  it("rejects signed-out callers before publishing", async () => {
    mocks.workspace.mockRejectedValue(new ProfileAccessError());

    await expect(changePublication({ publish: true, revision: 5 })).resolves.toEqual({
      error: "Publication access denied.",
      ok: false,
    });
    expect(mocks.rpc).not.toHaveBeenCalled();
  });

  it("hashes only after permission, mode, revision and attempt checks", async () => {
    const input = { password: "fictional-password", publish: true, revision: 5 };
    await expect(changePublication({ ...input, revision: 4 })).resolves.toMatchObject({
      ok: false,
    });
    expect(mocks.hash).not.toHaveBeenCalled();

    await expect(changePublication(input)).resolves.toMatchObject({ isPublic: true, ok: true });
    expect(mocks.rpc).toHaveBeenCalledWith("publish_portfolio_with_password", {
      expected_revision: 5,
      password_digest: "salted-digest",
      profile_id: "authorized-id",
    });

    mocks.hash.mockClear();
    mocks.reserve.mockResolvedValue({ data: false, error: null });
    await expect(changePublication(input)).resolves.toEqual({
      error: "Too many password changes. Try again later.",
      ok: false,
    });
    expect(mocks.hash).not.toHaveBeenCalled();

    mocks.read.mockResolvedValue({ id: "authorized-id", profile: {}, revision: 5 });
    await expect(changePublication(input)).resolves.toMatchObject({ ok: false });
    expect(mocks.hash).not.toHaveBeenCalled();
  });
});
