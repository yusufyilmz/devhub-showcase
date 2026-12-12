// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SectionBackground } from "./SectionBackground";

describe("SectionBackground", () => {
  afterEach(cleanup);

  it("is transparent and undecorated by default", () => {
    const { container } = render(<SectionBackground>Section</SectionBackground>);
    const root = container.querySelector('[data-slot="background"]');

    expect(root?.getAttribute("data-surface")).toBe("transparent");
    expect(root?.querySelectorAll("[data-layer]")).toHaveLength(1);
    expect(root?.querySelector("[data-layer='surface']")?.className).toContain("bg-transparent");
    expect(screen.getByText("Section")).toBeTruthy();
  });

  it("composes approved layers with explicit overrides", () => {
    const view = render(<SectionBackground preset="grid" />);
    expect(view.container.querySelector('[data-layer="grid"]')).not.toBeNull();
    view.rerender(<SectionBackground preset="mesh" />);
    expect(view.container.firstElementChild?.getAttribute("data-surface")).toBe("card");
    view.rerender(<SectionBackground preset="aurora" surface="muted" />);
    expect(view.container.firstElementChild?.getAttribute("data-surface")).toBe("muted");
  });
  it("adds a layer only when asked", () => {
    const { container } = render(<SectionBackground gradient="sky">Section</SectionBackground>);
    expect(container.querySelector("[data-layer='gradient']")).not.toBeNull();
  });
});
