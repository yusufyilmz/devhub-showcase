import { beforeEach, describe, expect, it, vi } from "vitest";

import { createStripeStore } from "./stripe-store";

const db = vi.hoisted(() => ({ from: vi.fn(), rpc: vi.fn() }));
vi.mock("@mydevstudio/services/billing/server", () => ({ billingServiceClient: () => db }));

const limits = { chat: 20, editor: 5 };

describe("Studio billing store", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it.each(["active", "trialing", "inactive", "canceled", "past_due"] as const)(
    "applies plan limits for %s",
    async (status) => {
      db.rpc.mockResolvedValue({ data: true, error: null });
      const state = { end: "2026-02-01", start: "2026-01-01", status, subscription: "sub_test" };
      await createStripeStore({}, limits).commit("owner", "lease", "event", state);
      const allowance =
        status === "active" || status === "trialing" ? limits : { chat: 0, editor: 0 };
      expect(db.rpc).toHaveBeenCalledExactlyOnceWith("commit_billing", {
        p_account: "owner",
        p_event: "event",
        p_lease: "lease",
        p_state: { ...state, ...allowance },
      });
    },
  );
  it("requires a matching owner and lease when saving a checkout", async () => {
    const query = {
      eq: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ error: { message: "Lease no longer held" } }),
      update: vi.fn().mockReturnThis(),
    };
    db.from.mockReturnValue(query);
    await expect(
      createStripeStore({}, limits).saveCheckout("owner", "lease", "cs_test"),
    ).rejects.toMatchObject({ code: "unavailable" });
    expect(query.eq).toHaveBeenCalledWith("account_id", "owner");
    expect(query.eq).toHaveBeenCalledWith("lease", "lease");
  });
});
