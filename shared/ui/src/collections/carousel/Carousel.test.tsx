// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Carousel,
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselProps,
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

function renderCarousel(onKeyDown?: () => void, setApi?: CarouselProps["setApi"]) {
  return render(
    <Carousel aria-label="Projects" onKeyDown={onKeyDown} setApi={setApi}>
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

  it("provides a minimum slide target size and a visible keyboard outline", () => {
    renderCarousel();
    const indicator = screen.getByRole("button", { name: "Go to slide 1" });
    expect(indicator.classList).toContain("min-w-6");
    expect(indicator.classList).toContain("min-h-6");
    expect(indicator.classList).toContain("focus-visible:outline-2");
    expect(indicator.classList).not.toContain("outline-none");
  });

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

  it("jumps when activating a slide indicator with theme motion disabled", () => {
    const setApi = vi.fn<NonNullable<CarouselProps["setApi"]>>();
    document.documentElement.dataset.transition = "none";
    try {
      renderCarousel(undefined, setApi);
      const api = setApi.mock.lastCall?.[0];
      if (!api) throw new Error("Missing carousel API");
      const scrollTo = vi.spyOn(api, "scrollTo");
      fireEvent.click(screen.getByRole("button", { name: "Go to slide 1" }));
      expect(scrollTo).toHaveBeenCalledWith(0, true);
    } finally {
      delete document.documentElement.dataset.transition;
    }
  });

  it("offers the autoplay toggle only when the carousel slides on its own", () => {
    const parts = (
      <>
        <CarouselContent>
          <CarouselItem>First</CarouselItem>
        </CarouselContent>
        <CarouselAutoplayToggle />
      </>
    );
    const { rerender } = render(<Carousel aria-label="Projects">{parts}</Carousel>);
    expect(screen.queryByRole("button", { name: /autoplay/ })).toBeNull();

    rerender(
      <Carousel aria-label="Projects" autoplay={2000}>
        {parts}
      </Carousel>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Pause autoplay" }));
    expect(screen.getByRole("button", { name: "Start autoplay" })).toBeTruthy();
    expect(screen.getByRole("region").getAttribute("data-autoplay")).toBe("paused");
  });

  it("keeps hover paused when focus leaves and uses vertical keys only for vertical carousels", () => {
    render(
      <Carousel aria-label="Gallery" autoplay orientation="vertical">
        <CarouselNext />
      </Carousel>,
    );
    const region = screen.getByRole("region");
    fireEvent.mouseEnter(region);
    fireEvent.blur(region);
    expect(region.getAttribute("data-autoplay")).toBe("paused");
    expect(fireEvent.keyDown(region, { key: "ArrowDown" })).toBe(false);
    expect(fireEvent.keyDown(region, { key: "ArrowRight" })).toBe(true);
  });
  it("throws when a part is used outside the carousel", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<CarouselNext />)).toThrow("within <Carousel>");
    spy.mockRestore();
  });
});
