// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselStatus,
} from "./Carousel";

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

function renderCarousel(onKeyDown?: () => void) {
  return render(
    <Carousel aria-label="Projects" onKeyDown={onKeyDown}>
      <CarouselContent>
        <CarouselItem>First</CarouselItem>
        <CarouselItem>Second</CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselStatus />
    </Carousel>,
  );
}

describe("Carousel", () => {
  afterEach(cleanup);

  it("exposes the region and its slides with carousel roles", () => {
    renderCarousel();

    const region = screen.getByRole("region", { name: "Projects" });
    expect(region.getAttribute("aria-roledescription")).toBe("carousel");
    expect(within(region).getAllByRole("group")).toHaveLength(2);
    expect(within(region).getByText("First").getAttribute("aria-roledescription")).toBe("slide");
  });

  it("labels the previous and next controls", () => {
    renderCarousel();

    expect(screen.getByRole("button", { name: "Previous slide" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Next slide" })).toBeTruthy();
  });

  it("shows the current slide position", () => {
    renderCarousel();

    // jsdom has no layout, so Embla reports its first snap as the only position.
    expect(screen.getByText(/^1 \/ \d+$/)).toBeTruthy();
  });

  it("leaves arrow keys to the caller when the handler prevents default", () => {
    const onKeyDown = vi.fn();
    renderCarousel(onKeyDown);

    fireEvent.keyDown(screen.getByRole("region"), { key: "ArrowRight" });
    expect(onKeyDown).toHaveBeenCalledTimes(1);
  });

  it("throws when a part is used outside the carousel", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<CarouselNext />)).toThrow("within <Carousel>");
    spy.mockRestore();
  });
});
