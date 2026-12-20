import { describe, expect, it } from "vitest";

import { BillingActionError, type SimulatedOrder, simulatePayment } from "./simulated-order.ts";

const request = "11111111-1111-4111-8111-111111111111";
const order: SimulatedOrder = {
  amountMinor: 150_000,
  requestId: null,
  status: "awaiting_payment",
};

describe("simulatePayment", () => {
  it("marks an awaiting order paid once for the same request", () => {
    const paid = simulatePayment(order, { amountMinor: 150_000, requestId: request });
    expect(paid).toEqual({ amountMinor: 150_000, requestId: request, status: "paid" });
    expect(simulatePayment(paid, { amountMinor: 150_000, requestId: request })).toEqual(paid);
  });

  it("refuses a second request, a mismatched amount, and a non-integer amount", () => {
    const paid = simulatePayment(order, { amountMinor: 150_000, requestId: request });
    expect(() =>
      simulatePayment(paid, {
        amountMinor: 150_000,
        requestId: "22222222-2222-4222-8222-222222222222",
      }),
    ).toThrow(BillingActionError);
    expect(() => simulatePayment(order, { amountMinor: 10, requestId: request })).toThrow(
      "does not match",
    );
    expect(() => simulatePayment(order, { amountMinor: 10.5, requestId: request })).toThrow(
      "minor units",
    );
  });

  it("does not include the order amount in a status refusal", () => {
    expect(() =>
      simulatePayment(
        { ...order, status: "refunded" },
        { amountMinor: 150_000, requestId: request },
      ),
    ).toThrow("cannot be paid");
  });
});
