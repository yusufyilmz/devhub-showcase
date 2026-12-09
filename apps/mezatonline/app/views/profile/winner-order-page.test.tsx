import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import type { WinnerOrder } from "@shared/mezatonline-lib/repositories/auctions";
import { JSDOM } from "jsdom";

import { getMessages } from "@mezatonline/i18n";

import { WinnerOrderPage } from "./winner-order-page";

const messages = getMessages("en");

function page(order: WinnerOrder, extra?: Record<string, unknown>) {
  return new JSDOM(
    renderToStaticMarkup(
      createElement(WinnerOrderPage, {
        action: async () => {},
        locale: "en",
        messages,
        order,
        slug: "pilot-clock",
        ...extra,
      } as never),
    ),
  ).window.document;
}

const snapshot = {
  amount_kurus: 12550,
  breakdown: {
    buyerTotal: 14050,
    commission: 1000,
    price: 12550,
    sellerTotal: 11550,
    shipping: 0,
    tax: 500,
  },
  payment_source: "simulated" as const,
  title: "Pilot clock",
};

describe("winner order details", () => {
  it("prints the cost snapshot, including a zero shipping line", () => {
    const document = page({ ...snapshot, status: "awaiting_payment" });
    const table = document.querySelector("table");
    expect(table?.querySelector("caption")?.textContent).toBe("Cost summary");
    expect(table?.textContent).toContain("Item price");
    expect(table?.textContent).toContain("125.5 TL");
    expect(table?.textContent).toContain("Seller commission");
    expect(table?.textContent).toContain("10 TL");
    expect(table?.textContent).toContain("Buyer shipping");
    expect(table?.textContent).toContain("0 TL");
    expect(table?.textContent).toContain("Buyer tax");
    expect(table?.textContent).toContain("5 TL");
    expect(table?.textContent).toContain("Order total");
    expect(table?.textContent).toContain("140.5 TL");
    expect(document.body.textContent).toContain("No money is charged");
  });

  it("does not invent cost lines when the snapshot is missing", () => {
    const document = page({
      amount_kurus: 12550,
      payment_source: null,
      status: "awaiting_payment",
      title: "Pilot clock",
    });
    expect(document.body.textContent).toContain("125.5 TL");
    expect(document.body.textContent).toContain("itemized cost snapshot is not available");
    expect(document.body.textContent).not.toContain("Buyer shipping");
    expect(document.body.textContent).not.toContain("0 TL");
  });

  it.each([
    ["awaiting_payment", "simulated", "The next step is a simulated payment."],
    ["paid", "simulated", "Simulated payment recorded."],
    ["paid", "provider", "does not confirm a new charge"],
    ["paid", null, "Shipment has not been marked."],
    ["fulfillment", "simulated", "not a delivery confirmation"],
    ["shipped", "simulated", "Delivery is not confirmed."],
    ["delivered", "simulated", "Delivery is recorded."],
    ["completed", "simulated", "The order is completed."],
    ["disputed", "simulated", "This is not a refund."],
    ["cancelled", "simulated", "No payment success is recorded"],
    ["refunded", "simulated", "The order is marked refunded."],
  ] as const)(
    "describes %s with payment source %s without a false success",
    (status, source, copy) => {
      const document = page({
        ...snapshot,
        payment_source: source,
        status,
      });
      expect(document.body.textContent).toContain(copy);
      expect(document.body.textContent).toContain(messages.orderCheckout.status[status]);
      if (!(status === "paid" && source === "simulated")) {
        expect(document.body.textContent).not.toContain("Simulated payment recorded.");
      }
    },
  );

  it("shows the delivery timeline and keeps payment controls off the seller view", () => {
    const document = page(
      { ...snapshot, status: "shipped" },
      {
        delivery: {
          action: async () => {},
          actions: ["delivered"],
          events: [
            {
              created_at: "2026-11-20T09:00:00.000Z",
              event_id: 8,
              next_status: "shipped",
              note: "Left with the carrier.",
              previous_status: "fulfillment",
            },
          ],
          status: "failed",
        },
        sale: true,
      },
    );
    expect(document.querySelector("time")?.getAttribute("dateTime")).toBe(
      "2026-11-20T09:00:00.000Z",
    );
    expect(document.body.textContent).toContain("Left with the carrier.");
    expect(document.body.textContent).toContain("That delivery update could not be saved.");
    expect(document.querySelector("button[value='pay']")).toBeNull();
    expect(document.body.textContent).toContain("Seller net proceeds");
  });

  it("shows a retry when the order cannot be loaded", () => {
    const document = new JSDOM(
      renderToStaticMarkup(
        createElement(WinnerOrderPage, {
          action: async () => {},
          loadError: true,
          locale: "en",
          messages,
          slug: "pilot-clock",
        } as never) as ReactElement,
      ),
    ).window.document;
    const retry = [...document.querySelectorAll("a")].find(
      (link) => link.textContent === "Try again",
    );
    expect(document.body.textContent).toContain("The order could not be loaded.");
    expect(retry?.getAttribute("href")).toBe("/en/account/orders/pilot-clock");
    expect(document.querySelector("table")).toBeNull();
  });
});
