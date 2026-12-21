import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ assign: vi.fn(), summary: vi.fn(), user: vi.fn() }));
vi.mock("@mydevstudio/services/auth", async (original) => ({
  ...(await original<typeof import("@mydevstudio/services/auth")>()),
  requireConfirmedUser: mocks.user,
}));
vi.mock("./repository", () => ({
  BillingRepository: class {
    summary = mocks.summary;
    assign = mocks.assign;
  },
}));

import { AuthAccessError } from "@mydevstudio/services/auth";

import { assignBillingProfile, readAccountBillingSummary, readBillingSummary } from "./account";
import type { BillingClient } from "./repository";

const session = async () => ({}) as BillingClient;

const id = "11111111-1111-4111-8111-111111111111";

describe("billing account actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id });
    mocks.summary.mockResolvedValue({ plan: "free" });
    mocks.assign.mockResolvedValue(undefined);
  });

  it("reads the summary for the confirmed account only", async () => {
    expect(await readBillingSummary(session, () => true)).toEqual({
      ok: true,
      summary: { aiConfigured: true, plan: "free" },
    });
    expect(mocks.summary).toHaveBeenCalledWith(id);
    mocks.user.mockRejectedValue(new AuthAccessError());
    expect(await readBillingSummary(session, () => true)).toEqual({
      error: "Sign in to access billing.",
      ok: false,
    });
  });

  it("rejects another account before reading its billing data", async () => {
    await expect(readAccountBillingSummary("other-account", session)).rejects.toThrow(
      "Billing unavailable.",
    );
    expect(mocks.summary).not.toHaveBeenCalled();
  });

  it("assigns a profile and refuses client-sent grants", async () => {
    expect(await assignBillingProfile({ profileId: "alpha" }, session)).toEqual({ ok: true });
    expect(mocks.assign).toHaveBeenCalledWith(id, "alpha", false);
    expect(await assignBillingProfile({ plan: "pro", profileId: "alpha" }, session)).toEqual({
      error: "Invalid assignment.",
      ok: false,
    });
    expect(mocks.assign).toHaveBeenCalledTimes(1);
  });

  it("fails closed on storage errors and oversized input", async () => {
    mocks.summary.mockRejectedValue(new Error("offline"));
    expect((await readBillingSummary(session, () => true)).ok).toBe(false);
    expect(await assignBillingProfile({ profileId: "x".repeat(2000) }, session)).toEqual({
      error: "Request too large.",
      ok: false,
    });
    expect(mocks.assign).not.toHaveBeenCalled();
  });
});
