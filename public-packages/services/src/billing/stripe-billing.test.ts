import { describe, expect, it, vi } from "vitest";

import { StripeBilling, stripeConfiguration } from "./stripe-billing.ts";

const config = {
  billingPath: "/settings/billing",
  customerKeyPrefix: "example-customer",
  key: "sk_test_fake",
  origin: "https://example.test",
  price: "price_demo",
  webhook: "whsec_test",
};

describe("Stripe configuration", () => {
  it("uses the host billing path and rejects unsafe return destinations and live keys", () => {
    expect(stripeConfiguration(config).billingPath).toBe("/settings/billing");
    for (const billingPath of ["//other.test", "https://other.test", "/\\other.test"]) {
      expect(() => stripeConfiguration({ ...config, billingPath })).toThrow();
    }
    expect(() => stripeConfiguration({ ...config, origin: "ftp://localhost" })).toThrow();
    expect(() => stripeConfiguration({ ...config, key: "live-key" })).toThrow();
  });
});

describe("Pricing", () => {
  it("returns only the configured flat sandbox price", async () => {
    const retrieve = vi.fn().mockResolvedValue({
      active: true,
      billing_scheme: "per_unit",
      currency: "eur",
      id: "price_demo",
      livemode: false,
      recurring: { interval: "month", interval_count: 1, usage_type: "licensed" },
      type: "recurring",
      unit_amount: 900,
    });
    const model = new StripeBilling(
      { prices: { retrieve } } as unknown as ConstructorParameters<typeof StripeBilling>[0],
      config,
    );
    expect(await model.publicPlan()).toEqual({
      amount: 900,
      available: true,
      currency: "eur",
      interval: "month",
      mode: "test",
    });
    retrieve.mockResolvedValue({
      active: true,
      billing_scheme: "per_unit",
      livemode: true,
      recurring: { interval: "month", interval_count: 1, usage_type: "licensed" },
      type: "recurring",
    });
    await expect(model.publicPlan()).rejects.toThrow();
    retrieve.mockResolvedValue({
      active: true,
      billing_scheme: "per_unit",
      livemode: false,
      recurring: { interval: "month", interval_count: 1, usage_type: "licensed" },
      type: "recurring",
      unit_amount: null,
    });
    await expect(model.publicPlan()).rejects.toThrow();
  });
});
