// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ScrollButton } from "./ScrollButton";

const ids = ["intro", "work", "contact"];
const button = () => screen.queryByRole("button", { name: "Scroll to next section" });

function renderSections(reducedMotion = false, initial = 0) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      addEventListener: vi.fn(),
      matches: reducedMotion,
      removeEventListener: vi.fn(),
    }),
  );
  let visible = initial;
  const scroll = ids.map(() => vi.fn());
  const view = render(
    <>
      {ids.map((id, index) => (
        <section
          id={id}
          key={id}
          ref={(node) => {
            if (!node) return;
            node.scrollIntoView = scroll[index] ?? vi.fn();
            node.getBoundingClientRect = () =>
              new DOMRect(0, (index - visible) * window.innerHeight, 100, window.innerHeight);
          }}
        />
      ))}
      <ScrollButton sectionIds={ids} />
    </>,
  );
  return {
    ...view,
    moveTo(index: number) {
      visible = index;
      fireEvent.scroll(window);
    },
    scroll,
  };
}

describe("ScrollButton", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("defaults the accessible name from its direction and calls onClick", () => {
    const onClick = vi.fn();
    render(<ScrollButton direction="up" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button", { name: "Scroll to top" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it.each([
    [false, "smooth"],
    [true, "instant"],
  ] as const)("moves one section at a time with reduced motion set to %s", (reduced, behavior) => {
    const { scroll, moveTo } = renderSections(reduced);
    const next = screen.getByRole("button", { name: "Scroll to next section" });
    expect(next.parentElement?.classList.contains("fixed")).toBe(true);
    fireEvent.click(next);
    expect(scroll[1]).toHaveBeenCalledWith({ behavior });
    fireEvent.click(next);
    expect(scroll[2]).toHaveBeenCalledWith({ behavior });
    expect(button()).toBeNull();
    moveTo(0);
    expect(button()).toBeTruthy();
  });

  it("tracks the viewport midpoint on mount and after manual scrolling", () => {
    const { scroll, moveTo } = renderSections(false, 2);
    expect(button()).toBeNull();
    moveTo(0.6);
    fireEvent.click(screen.getByRole("button"));
    expect(scroll[2]).toHaveBeenCalledOnce();
    expect(scroll[1]).not.toHaveBeenCalled();
  });

  it("stays in place for missing targets and hides when there is no next section", () => {
    const { rerender } = render(
      <>
        <section id="intro" />
        <section id="contact" />
        <ScrollButton sectionIds={ids} />
      </>,
    );
    const target = document.getElementById("contact");
    if (!target) throw new Error("Missing test target");
    target.scrollIntoView = vi.fn();
    fireEvent.click(screen.getByRole("button"));
    expect(target.scrollIntoView).not.toHaveBeenCalled();
    expect(button()).toBeTruthy();
    rerender(<ScrollButton sectionIds={["intro"]} />);
    expect(button()).toBeNull();
    rerender(<ScrollButton sectionIds={[]} />);
    expect(button()).toBeNull();
  });
});
