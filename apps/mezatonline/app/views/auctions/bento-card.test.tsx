// @vitest-environment jsdom

import { createElement } from "react";

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { CatalogListing } from "@shared/mezatonline-lib/repositories/auctions";

import { getMessages } from "@mezatonline/i18n";

import { FeaturedAuctionBentoCard } from "./bento-card";

vi.mock("next/image", () => ({
  default: (props: { alt?: string; src?: string }) =>
    createElement("img", { alt: props.alt, src: props.src }),
}));

const listing: CatalogListing = {
  auction_status: "open",
  category: "clocks-and-watches",
  ends_at: "2026-12-02T12:00:00.000Z",
  price_kurus: 10000,
  seller_name: "@seller",
  slug: "mantel-clock",
  title: "Mantel clock",
};

describe("featured auction card", () => {
  afterEach(cleanup);

  it("does not present category art as the listing photo", () => {
    const view = render(
      createElement(FeaturedAuctionBentoCard, {
        listing,
        locale: "en",
        messages: getMessages("en"),
      }),
    );
    expect(screen.getByText("No photos for this lot yet.")).toBeTruthy();
    expect(view.container.querySelector("img[src^='/category-']")).toBeNull();
    expect(view.container.querySelector("[data-slot=listing-media]")?.className).toMatch(
      /aspect-\[4\/3\]/,
    );
  });
});
