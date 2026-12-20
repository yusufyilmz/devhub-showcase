// @vitest-environment jsdom
import { act } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fakeScrollBox } from "../scroll/testing";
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

  it("floats as faint brushed metal, without a solid fill or shadow", () => {
    render(<ScrollButton direction="up" onClick={vi.fn()} />);
    const classes = screen.getByRole("button").className;
    expect(classes).toContain("linear-gradient");
    expect(classes).not.toMatch(/bg-primary|shadow-md/);
  });

  it("flips to back to top on the last section, and back again at the top", () => {
    const box = document.createElement("div");
    box.style.overflowY = "auto";
    document.body.append(box);
    const scrollTo = fakeScrollBox(box);
    const toTop = vi.fn();
    render(
      <>
        <section id="intro" />
        <section id="contact" />
        <ScrollButton backToTop sectionIds={["intro", "contact"]} />
      </>,
      { container: box },
    );
    box.scrollTo = toTop;
    // Content above the first section, so the top of the box is in no section at all.
    for (const [index, id] of ["intro", "contact"].entries()) {
      const section = document.getElementById(id);
      if (!section) throw new Error("Missing test section");
      section.getBoundingClientRect = () =>
        new DOMRect(0, 150 + index * 200 - box.scrollTop, 300, 200);
    }

    const control = screen.getByRole("button", { name: "Scroll to next section" });
    act(() => scrollTo(350));
    expect(screen.getByRole("button", { name: "Scroll to top" })).toBe(control);
    fireEvent.click(control);
    expect(toTop).toHaveBeenCalledWith({ behavior: "smooth", top: 0 });
    act(() => scrollTo(0));
    expect(screen.getByRole("button", { name: "Scroll to next section" })).toBe(control);
    box.remove();
  });

  it("bounces unless told not to", () => {
    const { rerender } = render(
      <>
        <section id="intro" />
        <section id="work" />
        <ScrollButton sectionIds={ids} />
      </>,
    );
    expect(screen.getByRole("button").className).toContain("animate-bounce");
    rerender(
      <>
        <section id="intro" />
        <section id="work" />
        <ScrollButton bounce={false} sectionIds={ids} />
      </>,
    );
    expect(screen.getByRole("button").className).not.toContain("animate-bounce");
  });

  it("moves through the sections of the scrolling box it sits in", () => {
    const box = document.createElement("div");
    box.style.overflowY = "auto";
    document.body.append(box);
    fakeScrollBox(box);
    render(
      <>
        <section id="intro" />
        <section id="work" />
        <ScrollButton sectionIds={ids} />
      </>,
      { container: box },
    );
    expect(screen.getByRole("button").parentElement?.classList.contains("sticky")).toBe(true);
    box.remove();
  });
});
