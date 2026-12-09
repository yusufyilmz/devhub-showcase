import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { MemberStorePage } from "@/app/views/profile/member-store-page";
import { SellerReputation } from "@/app/views/profile/seller-reputation";

const reputation = {
  average_stars: null,
  completed_sales: 0,
  progress: null,
  review_count: 0,
  reviews: [],
  verified: false,
};

function render(data, locale = "en") {
  return renderToStaticMarkup(
    createElement(SellerReputation, {
      labels: getMessages(locale).sellerReputation,
      locale,
      reputation: { ...reputation, ...data },
      showReviews: true,
    }),
  );
}

describe("seller reputation display", () => {
  it("keeps unrated sellers free of a synthetic rating and badge", () => {
    const html = render({});
    expect(html).toContain("No ratings yet");
    expect(html).not.toContain("out of 5 stars");
    expect(html).not.toContain("Verified seller");
    expect(html).toContain("does not certify that an item is authentic");
  });

  it("tells the owner when the storefront is private and a visitor that it is public", () => {
    const store = {
      accent: "teal",
      appearance: "light",
      avatarUrl: null,
      bio: "Collector",
      coverUrl: null,
      gallery: [],
      items: [],
      layout: "grid",
      username: "pilot_seller",
    };
    const messages = getMessages("en");
    const owner = renderToStaticMarkup(
      createElement(MemberStorePage, {
        isOwner: true,
        isPublic: false,
        locale: "en",
        lot: "clock",
        messages,
        store,
      }),
    );
    const visitor = renderToStaticMarkup(
      createElement(MemberStorePage, {
        isOwner: false,
        isPublic: true,
        locale: "en",
        lot: "clock",
        messages,
        store,
      }),
    );
    expect(owner).toContain("Your storefront is private. Visitors cannot see it.");
    expect(owner).toContain('href="/en/pilot_seller/edit"');
    expect(visitor).toContain("Public storefront");
    expect(visitor).not.toContain('href="/en/pilot_seller/edit"');
  });

  it("shows seller verification from the server with localized verified purchase reviews", () => {
    const html = render(
      {
        average_stars: 4.75,
        completed_sales: 24,
        review_count: 12,
        reviews: [{ body: "Paket özenliydi.", date: "2026-11-23", id: "review", stars: 5 }],
        verified: true,
      },
      "tr",
    );
    expect(html).toContain("Doğrulanmış satıcı");
    expect(html).toContain("4,75");
    expect(html).toContain("Doğrulanmış alışveriş");
    expect(html).toContain("Paket özenliydi.");
  });
});
