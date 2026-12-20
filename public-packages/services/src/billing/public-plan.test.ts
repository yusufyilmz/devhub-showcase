import { describe, expect, it } from "vitest";

import { billingDestination } from "./public-plan.ts";

describe("billingDestination", () => {
  it.each(["checkout.stripe.com", "billing.stripe.com"])("accepts HTTPS on %s", (host) => {
    const url = `https://${host}/session`;
    expect(billingDestination(url)).toBe(url);
  });

  it.each([
    "http://checkout.stripe.com/session",
    "https://checkout.stripe.com.example.test/session",
    "https://user@billing.stripe.com/session",
    "https://billing.stripe.com:8080/session",
  ])("rejects unsafe destinations such as %s", (url) => {
    expect(() => billingDestination(url)).toThrow("Invalid billing destination.");
  });
});
