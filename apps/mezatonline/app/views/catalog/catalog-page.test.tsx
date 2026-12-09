import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import { JSDOM } from "jsdom";

import { getMessages } from "@mezatonline/i18n";

import { CatalogPage } from "./catalog-page";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => createElement("img", props),
}));

describe("catalog discovery filters", () => {
  it("links a selected search chip back to the same query without that search", () => {
    const html = renderToStaticMarkup(
      createElement(CatalogPage, {
        invalidPrice: false,
        listings: [
          {
            auction_status: "open",
            category: "phones",
            ends_at: "2026-12-01T12:00:00.000Z",
            price_kurus: 3000,
            seller_name: "Pilot seller",
            slug: "phone-1",
            title: "Pilot phone",
          },
        ],
        loadFailed: false,
        locale: "en",
        lot: "clock",
        messages: getMessages("en"),
        page: 0,
        query: {
          category: "electronics",
          ending: "",
          lot: "clock",
          price: "",
          q: "Phone",
          seller: "",
          sort: "ending",
          status: "",
          subcategory: "phones",
        },
      }),
    );
    const document = new JSDOM(html).window.document;
    const chip = [...document.querySelectorAll("a")].find(
      (link) => link.textContent === "Search titles and descriptions: Phone",
    );
    const href = chip?.getAttribute("href") ?? "";
    expect(href).toContain("category=electronics");
    expect(href).toContain("subcategory=phones");
    expect(href).not.toContain("q=Phone");
    expect(html).toContain("xl:grid-cols-4");
    expect(html).toContain("Open for bids");
    expect(document.querySelector("time")?.getAttribute("datetime")).toBe(
      "2026-12-01T12:00:00.000Z",
    );
    expect(document.querySelector("button")?.textContent).toContain("Filters");
  });
});
