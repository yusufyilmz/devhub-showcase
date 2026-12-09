// @vitest-environment jsdom

import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { fireEvent, render, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { JSDOM } from "jsdom";

import { getMessages } from "@mezatonline/i18n";

import { AuctionSubmissionReviewPage } from "./auction-submission-review-page";
import { ItemReviewPage } from "./item-review-page";
import { SellerReviewPage } from "./seller-review-page";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => createElement("img", props),
}));

const messages = getMessages("en");

function dom(node: ReactElement) {
  return new JSDOM(renderToStaticMarkup(node)).window.document;
}

const clock = {
  auction_slug: null,
  buy_now: null,
  category: "collectibles",
  description: "A gilt mantel clock.",
  ends: "2026-12-02T18:00:00.000Z",
  history: [{ id: 4, reason: "Check the reserve.", status: "changes_requested" as const }],
  id: "submission-clock",
  image_order: [],
  increment: 1000,
  item_id: "item-clock",
  opening: 12550,
  photo_folder: "owner/item-clock",
  photoLoadFailed: false,
  photos: ["https://example.test/clock.jpg"],
  reserve: null,
  revision: 2,
  starts: "2026-12-01T18:00:00.000Z",
  status: "pending_review" as const,
  title: "Pilot clock",
};

describe("admin moderation workspace", () => {
  it("keeps auction approval immediate and asks before a rejection is recorded", () => {
    const document = dom(
      <AuctionSubmissionReviewPage
        action={async () => {}}
        canClearHold
        canReviewBusiness
        error={false}
        locale="en"
        lot="clock"
        messages={messages}
        submissions={[clock]}
      />,
    );
    const form = document.querySelector("form[aria-label='Pilot clock']");
    const approve = form?.querySelector("button[value='approved']");
    const reject = form?.querySelector("button[value='rejected']");
    expect(form?.querySelector("textarea[name='reason']")?.hasAttribute("required")).toBe(true);
    expect(approve?.getAttribute("type")).toBe("submit");
    expect(reject?.getAttribute("type")).toBe("button");
    expect(document.querySelector("time")?.getAttribute("dateTime")).toBe(clock.starts);
    expect(document.body.textContent).toContain("Pending review");
    expect(document.body.textContent).toContain("Check the reserve.");
    expect(document.querySelector("img")?.getAttribute("alt")).toContain("Pilot clock");
  });

  it("clears the confirmation and reason when switching auction submissions", () => {
    const manuscript = { ...clock, id: "submission-manuscript", title: "Pilot manuscript" };
    const { getByRole, unmount } = render(
      <AuctionSubmissionReviewPage
        action={async () => {}}
        canReviewBusiness
        error={false}
        locale="en"
        lot="clock"
        messages={messages}
        submissions={[
          { ...clock, photos: [] },
          { ...manuscript, photos: [] },
        ]}
      />,
    );
    try {
      const first = within(getByRole("form", { name: clock.title }));
      fireEvent.change(first.getByRole("textbox"), { target: { value: "Clock evidence" } });
      fireEvent.click(first.getByRole("button", { name: "Reject auction" }));
      expect(first.getByRole("group", { name: "Confirm decision" })).toBeTruthy();

      fireEvent.click(getByRole("button", { name: /Pilot manuscript/ }));
      const next = within(getByRole("form", { name: manuscript.title }));
      expect({
        confirmation: next.queryByRole("group", { name: "Confirm decision" }),
        reason: (next.getByRole("textbox") as HTMLTextAreaElement).value,
      }).toEqual({ confirmation: null, reason: "" });
    } finally {
      unmount();
    }
  });

  it("filters auction evidence and offers a retry when the queue fails to load", () => {
    const restricted = {
      ...clock,
      category: "cultural-property",
      id: "submission-manuscript",
      title: "Pilot manuscript",
    };
    const document = dom(
      <AuctionSubmissionReviewPage
        action={async () => {}}
        canReviewBusiness={false}
        error={false}
        locale="en"
        lot="clock"
        messages={messages}
        submissions={[clock, restricted]}
      />,
    );
    expect(document.querySelector("fieldset legend")?.textContent).toBe("Queue filters");
    expect(document.body.textContent).toContain("Restricted and flagged");
    expect(document.body.textContent).toContain("Pilot manuscript");

    const failed = dom(
      <AuctionSubmissionReviewPage
        action={async () => {}}
        canReviewBusiness
        error
        locale="en"
        lot="clock"
        messages={messages}
        submissions={[]}
      />,
    );
    const retry = [...failed.querySelectorAll("a")].find(
      (link) => link.textContent === "Try again",
    );
    expect(failed.body.textContent).toContain("Auction submissions could not be loaded.");
    expect(retry?.getAttribute("href")).toBe("/en/admin/auction-submissions");
  });

  it("flags restricted item categories without an authenticity claim", () => {
    const document = dom(
      <ItemReviewPage
        canReviewBusiness
        decideItem={async () => {}}
        decisionFailed={false}
        decisionSaved={false}
        error={false}
        items={[
          {
            description: "Unrecorded find.",
            id: "item-find",
            photoLoadFailed: false,
            photos: [{ path: "find.jpg", url: "https://example.test/find.jpg" }],
            review_history: [
              {
                created_at: "2026-11-01T10:00:00.000Z",
                id: 3,
                note: "Need papers",
                status: "changes_requested",
              },
            ],
            review_revision: 2,
            seller_id: "11111111-1111-1111-1111-111111111111",
            status: "pending_review",
            subcategory: "archaeological-material",
            title: "Unrecorded find",
          },
        ]}
        locale="en"
        lot="clock"
        messages={messages}
      />,
    );
    const form = document.querySelector("form[aria-label='Unrecorded find']");
    expect(document.body.textContent).toContain("Excluded from the pilot");
    expect(document.body.textContent).not.toContain("guaranteed authentic");
    expect(document.body.textContent).toContain("Need papers");
    expect(document.querySelector("time")?.getAttribute("dateTime")).toBe(
      "2026-11-01T10:00:00.000Z",
    );
    expect(document.querySelector("img")?.getAttribute("alt")).toContain("Unrecorded find");
    expect(form?.querySelector("button[value='approved']")?.getAttribute("type")).toBe("submit");
    expect(form?.querySelector("button[value='rejected']")?.getAttribute("type")).toBe("button");
    expect(document.body.textContent).not.toContain("11111111-1111-1111-1111-111111111111");
  });

  it("confirms seller verification and keeps application identifiers out of the visible queue", () => {
    const applicantId = "22222222-2222-2222-2222-222222222222";
    const document = dom(
      <SellerReviewPage
        applications={[
          {
            applicant_id: applicantId,
            business_name: "Ada Ltd",
            city: "Istanbul",
            display_name: "Ada Seller",
            seller_type: "business",
            submitted_at: "2026-11-02T09:00:00.000Z",
          },
        ]}
        canReviewCatalog
        decisionFailed={false}
        decisionSaved
        error={false}
        locale="en"
        lot="clock"
        messages={messages}
        reviewSeller={async () => {}}
        trust={{ action: async () => {}, notice: undefined }}
      />,
    );
    const region = document.querySelector(
      `section[aria-labelledby='seller-review-${applicantId}']`,
    );
    const verify = document.querySelector("button[value='verified']");
    const decline = document.querySelector("button[value='rejected']");
    expect(document.body.textContent).toContain("separate from earned reputation");
    expect(document.body.textContent).toContain("not a permit");
    expect(document.body.textContent).toContain("Do not copy them into public pages");
    expect(document.body.textContent).toContain("Istanbul");
    expect(document.body.textContent).toContain("Seller application decision saved.");
    expect(verify?.getAttribute("type")).toBe("button");
    expect(decline?.getAttribute("type")).toBe("button");
    expect(document.body.textContent).not.toContain(applicantId);
    expect(document.querySelector("input[name='applicantId']")?.getAttribute("value")).toBe(
      applicantId,
    );
    expect(region?.textContent).toContain("Ada Seller");
    expect(document.querySelector("select[name='operation']")).not.toBeNull();
    expect(document.body.textContent).toContain("do not verify identity");
  });
});
