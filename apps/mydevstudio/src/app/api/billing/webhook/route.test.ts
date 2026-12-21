import { beforeEach, describe, expect, it, vi } from "vitest";

import { createStripe } from "@mydevstudio/services/billing/stripe";

import { stripeSettings } from "@/features/billing/services/settings";

const mocks = vi.hoisted(() => ({ gateway: vi.fn(), sync: vi.fn() }));
vi.mock("@mydevstudio/services/billing/stripe", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@mydevstudio/services/billing/stripe")>();
  return {
    ...actual,
    billingGateway: mocks.gateway,
    synchronize: mocks.sync,
  };
});

import { POST } from "./route";

describe("Webhook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    for (const [name, value] of Object.entries({
      NEXT_PUBLIC_SITE_URL: "https://example.test",
      STRIPE_PRO_CHAT_LIMIT: "100",
      STRIPE_PRO_EDITOR_LIMIT: "10",
      STRIPE_PRO_PRICE_ID: "price_test",
      STRIPE_SECRET_KEY: "sk_test_fake",
      STRIPE_WEBHOOK_SECRET: "whsec_test",
    }))
      vi.stubEnv(name, value);
    mocks.gateway.mockReturnValue({
      config: { webhook: "whsec_test" },
      stripe: createStripe(stripeSettings()),
    });
    mocks.sync.mockResolvedValue(undefined);
  });
  function request(body: string, signature: string) {
    return POST(
      new Request("https://example.test/api/billing/webhook", {
        body,
        headers: { "stripe-signature": signature },
        method: "POST",
      }),
    );
  }
  it("enforces the raw byte limit before signature checks", async () => {
    expect((await request("é".repeat(500001), "invalid")).status).toBe(413);
    const large = new Request("https://example.test", {
      body: "{}",
      headers: { "content-length": "1000001" },
      method: "POST",
    });
    expect((await POST(large)).status).toBe(413);
    expect(large.bodyUsed).toBe(false);
    expect(mocks.sync).not.toHaveBeenCalled();
  });
  it("rejects unsigned and tampered payloads before synchronization", async () => {
    expect((await request("{}", "invalid")).status).toBe(400);
    expect(mocks.sync).not.toHaveBeenCalled();
  });
  it("accepts authentic test events and retries failures without acknowledging success", async () => {
    const body = JSON.stringify({
      data: { object: { customer: "cus_test" } },
      id: "evt_test",
      livemode: false,
      type: "customer.subscription.updated",
    });
    const signature = createStripe(stripeSettings()).webhooks.generateTestHeaderString({
      payload: body,
      secret: "whsec_test",
    });
    expect((await request(body, signature)).status).toBe(200);
    expect(mocks.sync).toHaveBeenCalledWith(
      expect.objectContaining({ stripe: expect.anything() }),
      "cus_test",
      "evt_test",
    );
    mocks.sync.mockRejectedValue(new Error("busy"));
    expect((await request(body, signature)).status).toBe(503);
  });
});

// Keep per-test configuration mutable; production schemas are validated separately.
vi.mock("@/env", () => ({ env: process.env }));
