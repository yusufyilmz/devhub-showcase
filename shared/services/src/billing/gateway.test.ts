import { describe, expect, it, vi } from "vitest";

import {
  type BillingStore,
  billingGateway,
  portal,
  synchronize,
  withBillingLease,
} from "./gateway.ts";

function setup() {
  const store = {
    accountFor: vi.fn<BillingStore["accountFor"]>().mockResolvedValue("account"),
    checkoutRecord: vi.fn<BillingStore["checkoutRecord"]>(),
    claim: vi.fn<BillingStore["claim"]>().mockResolvedValue(true),
    commit: vi.fn<BillingStore["commit"]>().mockResolvedValue(undefined),
    customerFor: vi.fn<BillingStore["customerFor"]>(),
    release: vi.fn<BillingStore["release"]>().mockResolvedValue(undefined),
    rotateCheckoutKey: vi.fn<BillingStore["rotateCheckoutKey"]>(),
    saveCheckout: vi.fn<BillingStore["saveCheckout"]>(),
    saveCustomer: vi.fn<BillingStore["saveCustomer"]>(),
  };
  const gateway = billingGateway({
    billingPath: "/settings",
    createStore: () => store,
    customerKeyPrefix: "example",
    key: "sk_test_fixture",
    origin: "https://example.test",
    price: "price_fixture",
    webhook: "whsec_fixture",
  });
  return { gateway, store };
}

describe("Billing gateway", () => {
  it("serializes portal access and releases its lease even for a missing customer", async () => {
    const { gateway, store } = setup();
    const settings = { ...gateway.config, createStore: () => store };
    store.claim.mockResolvedValueOnce(false);
    await expect(portal("account", settings)).rejects.toMatchObject({ code: "busy" });
    expect(store.customerFor).not.toHaveBeenCalled();
    expect(store.release).not.toHaveBeenCalled();
    store.customerFor.mockResolvedValueOnce(null);
    await expect(portal("account", settings)).rejects.toMatchObject({ code: "no_subscription" });
    expect(store.release).toHaveBeenCalledExactlyOnceWith(
      "account",
      store.claim.mock.calls[1]?.[1],
    );
  });
  it("never runs an action or releases a lease held by another request", async () => {
    const { gateway, store } = setup();
    store.claim.mockResolvedValue(false);
    const action = vi.fn();
    await expect(withBillingLease(gateway, "account", action)).rejects.toMatchObject({
      code: "busy",
    });
    expect(action).not.toHaveBeenCalled();
    expect(store.release).not.toHaveBeenCalled();
  });

  it("uses the same account and lease for the event and releases it on failure", async () => {
    const { gateway, store } = setup();
    const state = {
      end: "2026-02-01",
      start: "2026-01-01",
      status: "active" as const,
      subscription: "sub_test",
    };
    vi.spyOn(gateway.service, "state").mockResolvedValue(state);
    store.commit.mockRejectedValue(new Error("storage unavailable"));
    await expect(synchronize(gateway, "customer", "event")).rejects.toThrow("storage unavailable");
    const lease = store.claim.mock.calls[0]?.[1];
    expect(lease).toEqual(expect.any(String));
    expect(store.commit).toHaveBeenCalledExactlyOnceWith("account", lease, "event", state);
    expect(store.release).toHaveBeenCalledExactlyOnceWith("account", lease);
  });
});
