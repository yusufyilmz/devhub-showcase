import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ assign: vi.fn(), summary: vi.fn(), user: vi.fn() }));
vi.mock("@shared/auth", async (original) => ({
  ...(await original<typeof import("@shared/auth")>()),
  requireConfirmedUser: mocks.user,
}));
vi.mock("@shared/auth/server", () => ({ createClient: vi.fn().mockResolvedValue({}) }));
vi.mock("./repository", () => ({
  BillingRepository: class {
    summary = mocks.summary;
    assign = mocks.assign;
  },
}));
vi.mock("./premium-configuration", () => ({ premiumAiConfigured: () => true }));

import { AuthAccessError } from "@shared/auth";

import { assignBillingProfile, readBillingSummary } from "./account";

const id = "11111111-1111-4111-8111-111111111111";

describe("billing account actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.user.mockResolvedValue({ id });
    mocks.summary.mockResolvedValue({ plan: "free" });
    mocks.assign.mockResolvedValue(undefined);
  });

  it("reads the summary for the confirmed account only", async () => {
    expect(await readBillingSummary()).toEqual({
      ok: true,
      summary: { aiConfigured: true, plan: "free" },
    });
    expect(mocks.summary).toHaveBeenCalledWith(id);
    mocks.user.mockRejectedValue(new AuthAccessError());
    expect(await readBillingSummary()).toEqual({
      error: "Sign in to access billing.",
      ok: false,
    });
  });

  it("assigns a profile and refuses client-sent grants", async () => {
    expect(await assignBillingProfile({ profileId: "alpha" })).toEqual({ ok: true });
    expect(mocks.assign).toHaveBeenCalledWith(id, "alpha", false);
    expect(await assignBillingProfile({ plan: "pro", profileId: "alpha" })).toEqual({
      error: "Invalid assignment.",
      ok: false,
    });
    expect(mocks.assign).toHaveBeenCalledTimes(1);
  });

  it("fails closed on storage errors and oversized input", async () => {
    mocks.summary.mockRejectedValue(new Error("offline"));
    expect((await readBillingSummary()).ok).toBe(false);
    expect(await assignBillingProfile({ profileId: "x".repeat(2000) })).toEqual({
      error: "Request too large.",
      ok: false,
    });
    expect(mocks.assign).not.toHaveBeenCalled();
  });
});
