// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ContentCarousel } from "./ContentCarousel";

// Embla observes layout; jsdom has no layout, so stub the observers it creates.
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

afterEach(cleanup);

const items = [
  { content: <span>Artwork one</span>, id: "atlas", title: "Atlas interface" },
  { content: <span>Artwork two</span>, id: "editorial", title: "Editorial direction" },
  { content: <span>Artwork three</span>, id: "public-packages", title: "A shared design language" },
];

describe("ContentCarousel", () => {
  it("renders a named region with one captioned slide per item", () => {
    render(<ContentCarousel items={items} label="Selected work" />);

    expect(screen.getByRole("region", { name: "Selected work" })).toBeTruthy();
    expect(screen.getByText("Atlas interface")).toBeTruthy();
    expect(screen.getByText("Artwork two")).toBeTruthy();
    expect(screen.getByText("01 / 03")).toBeTruthy();
    expect(screen.getByText("03 / 03")).toBeTruthy();
  });

  it("links local artwork and keeps unsafe destinations as plain captions", () => {
    const linkedItems = [
      { content: "Artwork", href: "/work/atlas", id: "local", title: "Atlas work" },
      { content: "Artwork", href: "/\t/example.com", id: "unsafe", title: "Unsafe destination" },
    ];
    render(<ContentCarousel items={linkedItems} label="Selected work" />);

    expect(screen.getByRole("link", { name: "Atlas work" }).getAttribute("href")).toBe(
      "/work/atlas",
    );
    expect(screen.getByRole("heading", { level: 3, name: "Atlas work" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Unsafe destination" })).toBeNull();
  });

  it("shows previous and next controls by default", () => {
    render(<ContentCarousel items={items} label="Selected work" />);

    expect(screen.getByRole("button", { name: "Previous slide" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Next slide" })).toBeTruthy();
  });

  it("hides the controls when showControls is false", () => {
    render(<ContentCarousel items={items} label="Selected work" showControls={false} />);

    expect(screen.queryByRole("button", { name: "Next slide" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Previous slide" })).toBeNull();
  });

  it("renders nothing without items", () => {
    const { container } = render(<ContentCarousel items={[]} label="Selected work" />);

    expect(container.querySelector("[aria-roledescription=carousel]")).toBeNull();
  });
});
