// @vitest-environment jsdom

import assert from "node:assert/strict";
import { createElement } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { LotGallery } from "./lot-gallery";

vi.mock("next/image", () => ({
  default: (props: { alt?: string; sizes?: string; src?: string }) =>
    createElement("img", { alt: props.alt, sizes: props.sizes, src: props.src }),
}));

const labels = getMessages("en").home.gallery;
const photos = ["https://example.test/one.png", "https://example.test/two.png"];

function renderGallery(nextPhotos: string[] = photos) {
  return render(createElement(LotGallery, { labels, photos: nextPhotos, title: "Mantel clock" }));
}

describe("lot gallery", () => {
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

  it("reserves a frame and explains a missing photo without a stand-in image", () => {
    const view = renderGallery([]);
    expect(screen.getByText("No photos for this lot yet.")).toBeTruthy();
    expect(screen.queryByRole("img")).toBeNull();
    expect(screen.queryByRole("button", { name: "Next image" })).toBeNull();
    expect(view.container.querySelector("[data-slot=listing-media]")?.className).toMatch(
      /aspect-\[3\/4\]/,
    );
  });

  it("shows the active photo with previous, next, and thumbnail controls", () => {
    renderGallery();
    const current = screen.getByRole("img", { name: "Mantel clock" });
    expect(current.getAttribute("src")).toBe(photos[0]);
    expect(current.getAttribute("sizes")).toContain("100vw");
    expect(screen.getByRole("button", { name: "Previous image" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Next image" })).toBeTruthy();
    const [firstThumbnail, secondThumbnail] = screen.getAllByRole("button", {
      name: /Show Mantel clock/,
    });
    assert(firstThumbnail && secondThumbnail, "Expected both photo thumbnails");
    expect(firstThumbnail.getAttribute("aria-pressed")).toBe("true");
    expect(secondThumbnail.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(secondThumbnail);
    expect(screen.getByRole("img", { name: "Mantel clock" }).getAttribute("src")).toBe(photos[1]);
    expect(secondThumbnail.getAttribute("aria-pressed")).toBe("true");
  });
});
