import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { MarketplaceSaves } from "@/app/views/profile/marketplace-saves";

describe("member saved activity", () => {
  it("shows watching separately from saving and exposes one-click removal", () => {
    const html = renderToStaticMarkup(
      createElement(MarketplaceSaves, {
        action: async () => {},
        auction: getMessages("en").auction,
        entries: [
          { kind: "auction", slug: "auction-one", target: "lot-1", title: "Auction one" },
          {
            auction: {
              ends_at: "2026-12-01T12:00:00Z",
              starts_at: "2026-12-01T10:00:00Z",
              status: "scheduled",
            },
            kind: "watch",
            slug: "auction-two",
            target: "lot-2",
            title: "Auction two",
          },
        ],
        labels: getMessages("en").marketplaceSaves,
        locale: "en",
        lot: "vintage-clock",
        saveFailed: false,
      }),
    );
    expect(html).toContain('id="watched-auctions"');
    expect(html).toContain('href="/en/auctions/auction-two"');
    expect(html).toContain('name="kind" value="watch"');
    expect(html).toContain("Stop watching");
    expect(html).toContain("Remove saved auction");
  });

  it("links liked items and followed members to their public pages", () => {
    const html = renderToStaticMarkup(
      createElement(MarketplaceSaves, {
        action: async () => {},
        entries: [
          { kind: "item", slug: "member_shop", target: "item-id", title: "Restored radio" },
          { kind: "seller", slug: "member_shop", target: "seller-id", title: "@member_shop" },
        ],
        labels: getMessages("en").marketplaceSaves,
        locale: "en",
        lot: "vintage-clock",
        saveFailed: false,
      }),
    );

    expect(html).toContain('href="/en/member_shop/items/item-id"');
    expect(html).toContain('href="/en/member_shop"');
    expect(html).toContain("Restored radio");
  });
});
