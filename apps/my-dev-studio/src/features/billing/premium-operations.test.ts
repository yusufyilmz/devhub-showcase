import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ from: vi.fn() }));
vi.mock("@mydevstudio/services/billing/server", () => ({
  billingServiceClient: () => ({ from: mocks.from }),
}));

import { premiumChatAccount } from "./premium-operations";

const profile = "22222222-2222-4222-8222-222222222222";
const account = "11111111-1111-4111-8111-111111111111";

function billingRows({
  status = "active",
  isPublic = true,
  assigned = profile,
  enabled = true,
  chatLimit = 100,
}: {
  status?: string;
  isPublic?: boolean;
  assigned?: string;
  enabled?: boolean;
  chatLimit?: number;
} = {}) {
  const rows = new Map<string, unknown>([
    ["portfolio_profiles", { is_public: isPublic, owner_id: account }],
    ["billing_assignments", { chat_enabled: enabled, profile_id: assigned }],
    [
      "billing_entitlements",
      {
        account_id: account,
        chat_limit: chatLimit,
        editor_limit: 10,
        period_end: "2099-01-01T00:00:00+00:00",
        period_start: "2020-01-01T00:00:00+00:00",
        plan: "pro",
        status,
      },
    ],
  ]);
  mocks.from.mockImplementation((table: string) => {
    const query = {
      eq: () => query,
      maybeSingle: async () => ({ data: rows.get(table), error: null }),
      select: () => query,
    };
    return query;
  });
}

describe("portfolio chat billing access", () => {
  beforeEach(() => mocks.from.mockReset());

  it("resolves the owner of the assigned published portfolio with active usage", async () => {
    billingRows();
    await expect(premiumChatAccount(profile, {})).resolves.toBe(account);
  });

  it.each([
    { isPublic: false },
    { assigned: "other-profile" },
    { enabled: false },
    { status: "canceled" },
    { chatLimit: 0 },
  ])("returns no account for %j", async (settings) => {
    billingRows(settings);
    await expect(premiumChatAccount(profile, {})).resolves.toBeNull();
  });
});
