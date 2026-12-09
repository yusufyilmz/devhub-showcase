// @vitest-environment jsdom

import { createElement } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { MemberItemPage } from "./member-item-page";

vi.mock("next/image", () => ({
  default: (props: { alt?: string; src?: string }) =>
    createElement("img", { alt: props.alt, src: props.src }),
}));

const messages = getMessages("en");
const item = {
  auctionSlug: null,
  category: "phones",
  description: "A used phone with a visible scratch.",
  id: "61fd3d4d-e9ed-4e4a-9fc3-47b917e9f8cd",
  imageOrder: [],
  photoFolder: "owner/item",
  title: "Used phone",
};

function renderItem(overrides: Record<string, unknown> = {}) {
  return render(
    createElement(MemberItemPage, {
      item,
      locale: "en",
      lot: "clock",
      messages,
      photos: [],
      username: "seller",
      ...overrides,
    }),
  );
}

describe("member item detail", () => {
  beforeAll(() => {
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: (query: string) => ({
        addEventListener: () => undefined,
        addListener: () => undefined,
        dispatchEvent: () => false,
        matches: false,
        media: query,
        removeEventListener: () => undefined,
        removeListener: () => undefined,
      }),
    });
    class Observer {
      disconnect() {}
      observe() {}
      takeRecords() {
        return [];
      }
      unobserve() {}
    }
    vi.stubGlobal("IntersectionObserver", Observer);
    vi.stubGlobal("ResizeObserver", Observer);
  });

  afterEach(cleanup);

  it("shows storefront metadata without implying an open auction", () => {
    const view = renderItem();
    expect(screen.getByRole("heading", { name: "Used phone" })).toBeTruthy();
    expect(screen.getByText("Electronics")).toBeTruthy();
    expect(screen.getByText("Phones")).toBeTruthy();
    expect(screen.getByText("A used phone with a visible scratch.")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Listed by @seller" }).getAttribute("href")).toBe(
      "/en/seller",
    );
    expect(screen.getByText("No published auction is open for this item.")).toBeTruthy();
    expect(screen.queryByRole("link", { name: "View auction" })).toBeNull();
    expect(screen.queryByText(/approved/i)).toBeNull();
    expect(screen.getByText("No photos are available for this item.")).toBeTruthy();
    expect(view.container.querySelector("[data-slot=member-item]")?.className).toMatch(
      /grid-cols-1/,
    );
    expect(view.container.querySelector("[data-slot=member-item]")?.className).toMatch(
      /lg:grid-cols-/,
    );
  });

  it("offers the auction only when a published auction slug is present", () => {
    renderItem({ item: { ...item, auctionSlug: "used-phone" } });
    const auction = screen.getByRole("link", { name: "View auction" });
    expect(auction.getAttribute("href")).toBe("/en/auctions/used-phone");
    expect(screen.getByText("A published auction is open for this item.")).toBeTruthy();
    expect(screen.queryByText("No published auction is open for this item.")).toBeNull();
  });

  it("opens the photo gallery from a focusable control", () => {
    renderItem({
      photos: ["https://example.test/one.png", "https://example.test/two.png"],
    });
    const open = screen.getByRole("button", { name: "View photos in full screen" });
    open.focus();
    expect(document.activeElement).toBe(open);
    fireEvent.click(open);
    expect(screen.getAllByRole("button", { name: "Next image" }).length).toBeGreaterThan(0);
  });

  it("hides item details for private and unavailable access", () => {
    renderItem({ access: "private" });
    expect(screen.getAllByText("This item is private.").length).toBeGreaterThan(0);
    expect(screen.queryByText("A used phone with a visible scratch.")).toBeNull();
    expect(screen.queryByRole("link", { name: "View auction" })).toBeNull();
    cleanup();
    renderItem({ access: "unavailable", photosUnavailable: true });
    expect(screen.getAllByText("This item is unavailable.").length).toBeGreaterThan(0);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByText("A used phone with a visible scratch.")).toBeNull();
  });
});
