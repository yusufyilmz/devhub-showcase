// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { CollectionGrid } from "./CollectionGrid";

describe("CollectionGrid", () => {
  afterEach(cleanup);

  it("uses three columns on wide screens by default", () => {
    render(<CollectionGrid data-testid="grid">Items</CollectionGrid>);
    const grid = screen.getByTestId("grid");
    expect(grid.dataset.columns).toBe("3");
    expect(grid.className).toContain("lg:grid-cols-3");
  });

  it("keeps one column on narrow screens for every column count", () => {
    const { rerender } = render(
      <CollectionGrid columns={4} data-testid="grid">
        Items
      </CollectionGrid>,
    );
    expect(screen.getByTestId("grid").className).toContain("grid-cols-1");
    expect(screen.getByTestId("grid").className).toContain("lg:grid-cols-4");
    rerender(
      <CollectionGrid columns={1} data-testid="grid">
        Items
      </CollectionGrid>,
    );
    expect(screen.getByTestId("grid").className).not.toContain("md:grid-cols-2");
  });
});
