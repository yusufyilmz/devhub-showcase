import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ allow: vi.fn(async () => true), user: vi.fn(), warn: vi.fn() }));
vi.mock("@internal/utils/logger", () => ({ logger: { warn: mocks.warn } }));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowBillingSession: mocks.allow }));
vi.mock("@/env", () => ({ env: { VERCEL_ENV: "production" } }));
vi.mock("@mydevstudio/services/auth", async (original) => ({
  ...(await original<typeof import("@mydevstudio/services/auth")>()),
  requireConfirmedUser: mocks.user,
}));
vi.mock("@mydevstudio/services/auth/server", () => ({ createClient: async () => ({}) }));

import { AuthAccessError } from "@mydevstudio/services/auth";

import { billingMessages } from "../constants/messages";
import { billingPost } from "./get-billing";

describe("Handler", () => {
  it("checks origin and confirmed identity before creating billing sessions", async () => {
    const action = vi.fn().mockResolvedValue("https://checkout.stripe.com/test");
    const request = (origin: string) =>
      new Request("https://example.test/api/billing/checkout", {
        headers: { origin, "x-vercel-forwarded-for": "192.0.2.1" },
        method: "POST",
      });
    expect((await billingPost(request("https://other.test"), action)).status).toBe(403);
    expect(action).not.toHaveBeenCalled();
    mocks.user.mockRejectedValue(new AuthAccessError());
    expect((await billingPost(request("https://example.test"), action)).status).toBe(403);
    expect(action).not.toHaveBeenCalled();
    mocks.user.mockResolvedValue({ id: "verified-account" });
    const response = await billingPost(request("https://example.test"), action);
    expect(response.status).toBe(200);
    expect(action).toHaveBeenCalledWith("verified-account");
    expect(mocks.allow).toHaveBeenCalledExactlyOnceWith("192.0.2.1", "verified-account");
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });

  it("distinguishes local and provider throttles without logging the account or upstream payload", async () => {
    mocks.user.mockResolvedValue({ id: "private-account" });
    const request = new Request("https://example.test/api/billing/portal", {
      headers: { origin: "https://example.test" },
      method: "POST",
    });
    mocks.allow.mockResolvedValueOnce(false);
    const action = vi.fn().mockRejectedValue({ message: "private-response", statusCode: 429 });
    expect((await billingPost(request, action)).status).toBe(429);
    expect(action).not.toHaveBeenCalled();
    expect((await billingPost(request, action)).status).toBe(503);
    expect(mocks.warn.mock.calls.map(([fields]) => fields.errorCode)).toEqual([
      "BILLING_RATE_LIMIT",
      "STRIPE_RATE_LIMIT",
    ]);
    expect(JSON.stringify(mocks.warn.mock.calls)).not.toContain("private-");
  });

  it("returns allowlisted billing error codes and hides raw upstream failures", async () => {
    const { BillingActionError } = await import("@mydevstudio/services/billing");
    mocks.user.mockResolvedValue({ id: "verified-account" });
    const request = () =>
      new Request("https://example.test/api/billing/portal", {
        headers: { origin: "https://example.test" },
        method: "POST",
      });
    const known = await billingPost(request(), async () => {
      throw new BillingActionError("no_subscription");
    });
    expect(await known.json()).toMatchObject({
      code: "no_subscription",
      error: billingMessages.no_subscription,
    });
    const unknown = await billingPost(request(), async () => {
      throw new Error("private provider response secret");
    });
    expect(unknown.status).toBe(503);
    expect(await unknown.text()).not.toContain("secret");
  });
});
