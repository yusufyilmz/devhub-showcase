// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { research } from "../SectionViews.fixtures";
import { SectionCarousel } from "./SectionCarousel";

describe("SectionCarousel", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("uses the shared slide roles while preserving section links and translated controls", () => {
    vi.stubGlobal("IntersectionObserver", ResizeObserver);
    render(
      <SectionCarousel
        {...research}
        nextLabel="Sonraki"
        previousLabel="Önceki"
        sectionId="research"
      />,
    );
    const carousel = screen.getByRole("region", { name: research.label });
    expect(carousel.id).toBe("research");
    expect(carousel.getAttribute("aria-roledescription")).toBe("carousel");
    expect(within(carousel).getAllByRole("group")).toHaveLength(research.items.length);
    const previous = within(carousel).getByRole("button", { name: "Önceki" });
    const next = within(carousel).getByRole("button", { name: "Sonraki" });
    const track = document.getElementById(next.getAttribute("aria-controls") ?? "");
    expect(track).toBeTruthy();
    expect(previous.getAttribute("aria-controls")).toBe(track?.id);
    expect(track?.textContent).toContain(research.items[1]?.content);
  });
});
