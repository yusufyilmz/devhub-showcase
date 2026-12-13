// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Gallery } from "./Gallery";
import { GalleryItem } from "./GalleryItem";

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
vi.stubGlobal("IntersectionObserver", ObserverStub);
vi.stubGlobal("ResizeObserver", ObserverStub);

function items() {
  return [
    <GalleryItem index="01 / 02" key="a" size="feature" title="Atlas interface">
      <span>Atlas media</span>
    </GalleryItem>,
    <GalleryItem key="b" size="tile" title="Shop vase">
      <span>Vase media</span>
    </GalleryItem>,
  ];
}

describe("Gallery", () => {
  afterEach(cleanup);

  it("uses the grid layout by default", () => {
    render(<Gallery>{items()}</Gallery>);

    expect(
      screen.getByText("Atlas media").closest("[data-slot='gallery']")?.getAttribute("data-layout"),
    ).toBe("grid");
  });

  it("preserves the caller's grid gap at all densities", () => {
    const { container } = render(<Gallery className="gap-s">{items()}</Gallery>);
    const root = container.querySelector('[data-slot="gallery"]');
    expect(root?.className.split(" ").filter((name) => name.startsWith("gap-"))).toEqual(["gap-s"]);
  });

  it("wraps each item in a carousel slide", () => {
    render(
      <Gallery label="Work" layout="carousel">
        {items()}
      </Gallery>,
    );

    expect(screen.getByRole("region", { name: "Work" })).toBeTruthy();
    expect(screen.getAllByRole("group")).toHaveLength(2);
  });
});

describe("GalleryItem", () => {
  afterEach(cleanup);

  it("renders the index and title in a figure caption", () => {
    render(
      <GalleryItem index="01 / 04" title="Atlas interface">
        <span>media</span>
      </GalleryItem>,
    );

    const figure = screen.getByText("Atlas interface").closest("figure");
    expect(figure).toBeTruthy();
    expect(screen.getByText("01 / 04")).toBeTruthy();
  });

  it("makes the whole item a link when given an href", () => {
    render(
      <GalleryItem href="/work/atlas" title="Atlas">
        <span>media</span>
      </GalleryItem>,
    );

    expect(screen.getByRole("link").getAttribute("href")).toBe("/work/atlas");
  });
});
