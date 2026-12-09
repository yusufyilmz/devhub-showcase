import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { AuctionSubmissionReviewPage } from "@/app/views/admin/auction-submission-review-page";

describe("auction moderation navigation", () => {
  it("offers separate auction, item policy, and business verification queues", () => {
    const html = renderToStaticMarkup(
      createElement(AuctionSubmissionReviewPage, {
        action: async () => {},
        canReviewBusiness: true,
        error: false,
        locale: "en",
        lot: "clock",
        messages: getMessages("en"),
        submissions: [],
      }),
    );
    expect(html).toContain('href="/en/admin/item-review?lot=clock"');
    expect(html).toContain('href="/en/admin/seller-review?lot=clock"');
    expect(html).toContain('href="/en/admin/auction-submissions"');
  });
});
