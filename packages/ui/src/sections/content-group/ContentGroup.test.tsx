// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ContentGroup } from "./ContentGroup";

describe("ContentGroup", () => {
  afterEach(cleanup);

  it("stacks blocks in one column by default", () => {
    render(<ContentGroup data-testid="group">Blocks</ContentGroup>);
    const group = screen.getByTestId("group");
    expect(group.dataset.layout).toBe("stack");
    expect(group.className).toContain("flex-col");
  });

  it("uses a grid for the grid layout", () => {
    render(
      <ContentGroup data-testid="group" layout="grid">
        Blocks
      </ContentGroup>,
    );
    const group = screen.getByTestId("group");
    expect(group.className).toContain("grid");
    expect(group.className).toContain("md:grid-cols-2");
  });

  it("gives the split layout an uneven two-column track", () => {
    render(
      <ContentGroup data-testid="group" layout="split">
        Blocks
      </ContentGroup>,
    );
    expect(screen.getByTestId("group").className).toContain(
      "md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
    );
  });

  it("uses the shared Masonry renderer and keeps children in reading order", () => {
    render(
      <ContentGroup aria-label="Services" layout="masonry" role="group">
        <p>Research</p>
        <p>Design</p>
        <p>Delivery</p>
      </ContentGroup>,
    );

    const group = screen.getByRole("group", { name: "Services" });
    expect(group.dataset.layout).toBe("masonry");
    expect(group.dataset.slot).toBe("masonry");
    expect(Array.from(group.children, (child) => child.textContent)).toEqual([
      "Research",
      "Design",
      "Delivery",
    ]);
  });
});
