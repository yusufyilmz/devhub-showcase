import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it, vi } from "vitest";

import type { AuctionSubmission } from "@shared/mezatonline-lib/repositories/auctions";
import { JSDOM } from "jsdom";

import { getMessages } from "@mezatonline/i18n";

import { AuctionSubmissionsPage } from "./auction-submissions-page";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: ReactElement | string;
    href: string | { pathname?: string };
  }) =>
    createElement(
      "a",
      { ...props, href: typeof href === "string" ? href : href.pathname },
      children,
    ),
}));

const messages = getMessages("en");

function dom(node: ReactElement) {
  return new JSDOM(renderToStaticMarkup(node)).window.document;
}

const clock = {
  auction_slug: null,
  buy_now: 25000,
  category: "collectibles",
  description: "A gilt mantel clock.",
  ends: "2026-12-02T21:00",
  history: [{ id: 4, reason: "Raise the bid increment.", status: "changes_requested" as const }],
  id: "submission-clock",
  image_order: [],
  increment: 1000,
  item_id: "item-clock",
  opening: 12550,
  photo_folder: "owner/item-clock",
  reserve: 20000,
  revision: 2,
  starts: "2026-12-01T18:00",
  status: "draft" as const,
  title: "Pilot clock",
} satisfies AuctionSubmission;

function page(
  overrides: Partial<{
    error: boolean;
    items: { id: string; title: string }[];
    notice: string;
    selected: AuctionSubmission;
    submissions: AuctionSubmission[];
  }> = {},
) {
  return dom(
    <AuctionSubmissionsPage
      error={overrides.error ?? false}
      items={overrides.items ?? [{ id: "item-clock", title: "Pilot clock" }]}
      locale="en"
      messages={messages}
      notice={overrides.notice}
      requestId={overrides.selected?.id ?? "submission-new"}
      saveSubmission={async () => {}}
      selected={overrides.selected}
      submissions={overrides.submissions ?? []}
    />,
  );
}

describe("auction submission workspace", () => {
  it("groups a new request into inventory, schedule, pricing, reserve and fees", () => {
    const document = page();
    const legends = [...document.querySelectorAll("legend")].map((node) => node.textContent);
    expect(legends).toEqual(["Inventory", "Schedule", "Pricing", "Reserve and Buy Now", "Fees"]);
    const trigger = document.getElementById("auction-item");
    expect(trigger?.textContent).toContain(messages.auctionSubmissions.chooseItem);
    expect(trigger?.getAttribute("aria-required")).toBe("true");
    expect(document.body.textContent).toContain("Times use Türkiye (Europe/Istanbul).");
    expect(document.body.textContent).toContain(
      "A reserve is optional and must be at least the opening price.",
    );
    expect(document.body.textContent).toContain(
      "Seller commission, shipping and tax are not chosen on this form.",
    );
    expect(document.body.textContent).not.toContain("%");
    expect(document.getElementById("auction-starts")?.getAttribute("aria-describedby")).toBe(
      "auction-timezone",
    );
    expect(document.getElementById("auction-opening")?.className).toContain("min-h-11");
    expect(document.querySelector("button[value='submit']")?.className).toContain("min-h-11");
    expect(document.body.textContent).toContain("You have no auction requests yet.");
  });

  it("shows only the eligible items passed in and an empty inventory state", () => {
    const document = page({ items: [] });
    expect(document.getElementById("auction-item")).toBeNull();
    expect(document.body.textContent).toContain(
      "Add an eligible item to your inventory to request an auction.",
    );
    expect(document.body.textContent).not.toContain("Pilot clock");
  });

  it("shows pending review without an editable form and keeps the review reason", () => {
    const pending = {
      ...clock,
      history: [{ id: 5, reason: "", status: "pending_review" as const }],
      status: "pending_review" as const,
    };
    const document = page({ selected: pending, submissions: [pending] });
    expect(document.querySelector("form")).toBeNull();
    expect(document.querySelector("[aria-current='step']")?.textContent).toContain(
      "Pending review",
    );
    expect(document.body.textContent).toContain("This request is waiting for review.");
    expect(document.querySelector("time")?.getAttribute("dateTime")).toBe("2026-12-01T18:00");
    expect(document.body.textContent).toContain("1 Dec 2026, 18:00");
    expect(document.body.textContent).toContain("125.5 TL");
    expect(document.body.textContent).toContain("200 TL");
    expect(document.body.textContent).toContain("250 TL");
  });

  it("shows a rejected outcome and a changes-requested form with the reviewer note", () => {
    const rejected = {
      ...clock,
      history: [
        { id: 6, reason: "The reserve is above the allowed lot.", status: "rejected" as const },
      ],
      status: "rejected" as const,
    };
    const rejectedDocument = page({ selected: rejected, submissions: [rejected] });
    expect(rejectedDocument.querySelector("form")).toBeNull();
    expect(rejectedDocument.body.textContent).toContain("This request was rejected.");
    expect(rejectedDocument.body.textContent).toContain("The reserve is above the allowed lot.");

    const changesRequested = { ...clock, status: "changes_requested" as const };
    const changes = page({ selected: changesRequested, submissions: [changesRequested] });
    expect(changes.querySelector("form")).not.toBeNull();
    expect(changes.querySelector("[aria-current='step']")?.textContent).toContain(
      "Changes requested",
    );
    expect(changes.body.textContent).toContain("Raise the bid increment.");
    expect(changes.getElementById("auction-increment")?.getAttribute("value")).toBe("10.00");
  });

  it("shows accepted, failed and saved states from the server", () => {
    const scheduled = {
      ...clock,
      auction_slug: "auction-submission-clock",
      history: [{ id: 7, reason: "Approved for the pilot schedule.", status: "approved" as const }],
      status: "scheduled" as const,
    };
    const accepted = page({ selected: scheduled, submissions: [scheduled] });
    expect(
      accepted.querySelector("a[href='/en/auctions/auction-submission-clock']"),
    ).not.toBeNull();
    expect(accepted.querySelector("[aria-current='step']")?.textContent).toContain("Scheduled");
    expect(accepted.body.textContent).toContain("This request was accepted.");

    const failed = page({ notice: "failed" });
    expect(failed.querySelector("[role='alert']")?.textContent).toContain(
      "The submission could not be saved.",
    );
    const loaded = page({ error: true });
    expect(loaded.querySelector("[role='alert']")?.textContent).toContain(
      "Auction submissions could not be loaded.",
    );
    const draft = page({ notice: "draft", selected: clock, submissions: [clock] });
    expect(draft.querySelector("[role='status']")?.textContent).toContain("Auction draft saved.");
    const submitted = page({
      notice: "submit",
      selected: { ...clock, status: "pending_review" },
      submissions: [{ ...clock, status: "pending_review" }],
    });
    expect(submitted.querySelector("[role='status']")?.textContent).toContain(
      "Auction submitted for review.",
    );
  });
});
