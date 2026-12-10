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
    expect(root?.querySelectorAll("[data-background-layer]")).toHaveLength(1);
    expect(root?.querySelector("[data-background-layer='surface']")?.className).toContain(
      "bg-transparent",
    );
    expect(screen.getByText("Section")).toBeTruthy();
  });

  it("adds a layer only when asked", () => {
    const { container } = render(<SectionBackground gradient="sky">Section</SectionBackground>);
    expect(container.querySelector("[data-background-layer='gradient']")).not.toBeNull();
  });
});
