// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { HoverOverlayCard } from "./HoverOverlayCard";

afterEach(cleanup);

const image = <span>resting</span>;
const hoverImage = <span>hover</span>;

function cardOf(container: HTMLElement) {
  return container.querySelector("[data-slot='hover-overlay-card']") as HTMLElement;
}

describe("HoverOverlayCard", () => {
  it("keeps the title and description visible without hover", () => {
    render(
      <HoverOverlayCard
        description="A quiet mountain ridgeline under an open sky."
        image={image}
        title="Frames"
      />,
    );
    expect(screen.getByRole("heading", { name: "Frames" })).toBeTruthy();
    expect(screen.getByText("A quiet mountain ridgeline under an open sky.")).toBeTruthy();
  });

  it("renders the hover image only in two-media mode", () => {
    const { container, rerender } = render(
      <HoverOverlayCard hoverImage={hoverImage} image={image} title="Frames" />,
    );
    expect(container.querySelector("[data-slot='hover-overlay-hover-image']")).not.toBeNull();
    expect(cardOf(container).getAttribute("data-media")).toBe("two");

    rerender(
      <HoverOverlayCard hoverImage={hoverImage} image={image} media="single" title="Frames" />,
    );
    expect(container.querySelector("[data-slot='hover-overlay-hover-image']")).toBeNull();
    expect(cardOf(container).getAttribute("data-media")).toBe("single");
  });

  it("forces the hover image with state=hover", () => {
    const { container } = render(
      <HoverOverlayCard hoverImage={hoverImage} image={image} state="hover" title="Frames" />,
    );
    expect(cardOf(container).getAttribute("data-state")).toBe("hover");
  });

  it("makes the whole card a keyboard-reachable link named by its title", () => {
    render(<HoverOverlayCard href="/frames" image={image} title="Frames" />);
    const link = screen.getByRole("link", { name: "Frames" });
    expect(link.getAttribute("href")).toBe("/frames");
  });
});
