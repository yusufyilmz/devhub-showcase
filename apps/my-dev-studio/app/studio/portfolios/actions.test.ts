import { beforeEach, describe, expect, it, vi } from "vitest";

import { profile } from "@shared/config";
import { ProfileAccessError } from "@shared/lib/profile";

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  guard: vi.fn(),
  managed: vi.fn(),
}));
vi.mock("@/services/management/get-portfolios", () => ({
  createManaged: mocks.create,
  managedRepository: mocks.managed,
  requirePortfolioAdmin: mocks.guard,
}));

import { createManagedPortfolioAction, transferManagedPortfolioAction } from "./actions";

const id = "88888888-8888-4888-8888-888888888888";
const create = (body: unknown) => createManagedPortfolioAction(JSON.stringify(body));

describe("Managed portfolio actions", () => {
  beforeEach(() => vi.resetAllMocks());

  it("blocks ordinary users and signed out users before creation", async () => {
    mocks.guard.mockRejectedValue(new ProfileAccessError());
    expect(await create({ profile, username: "sample" })).toHaveProperty("status", 403);
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("creates only a private managed profile with validated content and a server verified administrator", async () => {
    const admin = { user: { id: "verified-admin" } };
    mocks.guard.mockResolvedValue(admin);
    mocks.create.mockResolvedValue({ id });
    const result = await create({
      isPublic: true,
      managed_by: "victim",
      owner_id: "victim",
      profile,
      username: "sample-import",
    });
    expect(result).toEqual({ id });
    expect(mocks.create.mock.calls[0]?.slice(0, 2)).toEqual([admin, "sample-import"]);
    expect(mocks.create.mock.calls[0]).toHaveLength(3);
  });

  it("rejects invalid imports and oversized bodies without writing records", async () => {
    mocks.guard.mockResolvedValue({});
    expect(await create({ profile, username: "admin" })).toHaveProperty("status", 400);
    expect(await create({ profile: {}, username: "valid" })).toHaveProperty("status", 400);
    expect(await createManagedPortfolioAction("x".repeat(250_001))).toHaveProperty("status", 413);
    expect(mocks.create).not.toHaveBeenCalled();
  });
  it("rechecks management before a transfer", async () => {
    mocks.managed.mockRejectedValue(new ProfileAccessError());
    const result = await transferManagedPortfolioAction(
      id,
      JSON.stringify({ email: "owner@example.com", revision: 2 }),
    );
    expect(result).toHaveProperty("status", 403);
    expect(mocks.managed).toHaveBeenCalledExactlyOnceWith(id);
  });

  it("reports transfer failures without performing an alternate ownership write", async () => {
    const rpc = vi.fn().mockResolvedValue({
      error: { code: "23505", message: "This account already has edited work" },
    });
    mocks.managed.mockResolvedValue({ client: { rpc }, repository: { id } });
    const result = await transferManagedPortfolioAction(
      id,
      JSON.stringify({ email: "owner@example.com", revision: 2 }),
    );
    expect(result).toEqual({ error: "This account already has edited work", status: 409 });
    expect(rpc).toHaveBeenCalledWith("transfer_managed_portfolio", {
      expected_revision: 2,
      profile_id: id,
      target_email: "owner@example.com",
    });
  });
});
