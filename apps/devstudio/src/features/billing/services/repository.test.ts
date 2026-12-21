import { describe, expect, it, vi } from "vitest";

import { type BillingClient, PremiumUsageRepository } from "./repository";

describe("pending usage cancellation", () => {
  it("matches the reserved attempt by owner, profile, feature and request", async () => {
    const query = {
      delete: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ error: null }),
    };
    const client = { from: vi.fn().mockReturnValue(query) };
    const repository = new PremiumUsageRepository(client as unknown as BillingClient);
    const input = {
      accountId: "owner",
      feature: "studio_assistant" as const,
      requestId: "attempt",
      resourceId: "profile",
    };
    await repository.cancel(input);
    expect(client.from).toHaveBeenCalledWith("billing_usage");
    expect(query.delete).toHaveBeenCalledOnce();
    expect(query.eq.mock.calls).toEqual([
      ["request_id", "attempt"],
      ["account_id", "owner"],
      ["profile_id", "profile"],
      ["feature", "studio_assistant"],
      ["outcome", "reserved"],
    ]);
    query.single.mockResolvedValueOnce({ error: new Error("missing") });
    await expect(repository.cancel(input)).rejects.toThrow("Usage cancellation unavailable");
  });
});
