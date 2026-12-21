import { describe, expect, it, vi } from "vitest";

vi.mock("@/env", () => ({ env: { STRIPE_PRO_CHAT_LIMIT: "100", STRIPE_PRO_EDITOR_LIMIT: "10" } }));

const mocks = vi.hoisted(() => ({ allow: vi.fn(async () => true), pricing: vi.fn() }));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowPricing: mocks.allow }));
vi.mock("@mydevstudio/services/billing/stripe", () => ({ publicPricing: mocks.pricing }));

import { GET } from "./route";

describe("Pricing", () => {
  it("refuses throttled pricing requests without calling Stripe", async () => {
    mocks.allow.mockResolvedValueOnce(false);
    expect((await GET(new Request("https://example.test/api/billing/pricing"))).status).toBe(429);
    expect(mocks.pricing).not.toHaveBeenCalled();
  });
  it("publicly caches safe pricing but never caches a configuration error", async () => {
    mocks.pricing.mockResolvedValue({
      amount: 900,
      available: true,
      currency: "eur",
      mode: "test",
    });
    const fetchPrice = (query: string) =>
      GET(new Request(`https://example.test/api/billing/pricing?${query}`));
    const [response] = await Promise.all([fetchPrice("one"), fetchPrice("two")]);
    await fetchPrice("three");
    expect(mocks.pricing).toHaveBeenCalledTimes(1);
    expect(await response.json()).toMatchObject({ amount: 900, chatLimit: 100, editorLimit: 10 });
    expect(response.headers.get("cache-control")).toContain("public");
    mocks.pricing.mockRejectedValue(new Error("sk_test_SECRET"));
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 301000);
    const error = await fetchPrice("four");
    vi.restoreAllMocks();
    expect(error.status).toBe(503);
    expect(error.headers.get("cache-control")).toBe("no-store");
    expect(JSON.stringify(await error.json())).not.toContain("SECRET");
  });
});
