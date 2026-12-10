// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CarouselProgress } from "./CarouselProgress";

describe("CarouselProgress", () => {
  afterEach(cleanup);

  it("announces the current slide out of the total", () => {
    render(<CarouselProgress active={2} count={4} />);

    const bar = screen.getByRole("progressbar", { name: "Slide 2 of 4" });
    expect(bar.getAttribute("aria-valuenow")).toBe("2");
    expect(bar.getAttribute("aria-valuemax")).toBe("4");
  });

  it("draws one segment per slide and widens only the active one", () => {
    const { container } = render(<CarouselProgress active={3} count={5} />);

    const segments = container.querySelectorAll("span[aria-hidden]");
    expect(segments).toHaveLength(5);
    const activeSegments = Array.from(segments).filter((segment) =>
      segment.className.includes("w-10"),
    );
    expect(activeSegments).toHaveLength(1);
    expect(activeSegments[0]?.getAttribute("data-active")).toBe("true");
  });

  it("clamps an out-of-range active slide to the last segment", () => {
    render(<CarouselProgress active={5} count={3} />);

    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("3");
  });
});
