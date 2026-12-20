// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Masonry } from "./Masonry";

describe("Masonry", () => {
  afterEach(cleanup);

  it("wraps each card in its own item and keeps reading order", () => {
    const { container } = render(
      <Masonry>
        <article>First</article>
        <article>Second</article>
        <article>Third</article>
      </Masonry>,
    );

    const items = container.querySelectorAll('[data-slot="masonry-item"]');
    expect(items).toHaveLength(3);
    expect(items[0]?.textContent).toBe("First");
    expect(items[2]?.textContent).toBe("Third");
  });

  it("lets a named gap override replace the default spacing", () => {
    const { container } = render(<Masonry className="gap-lg">Item</Masonry>);
    const root = container.querySelector('[data-slot="masonry"]');
    expect(root?.className.split(" ").filter((name) => name.startsWith("gap-"))).toEqual([
      "gap-lg",
    ]);
  });

  it("skips empty children", () => {
    const { container } = render(
      <Masonry>
        {null}
        <article>Only card</article>
        {false}
      </Masonry>,
    );

    expect(container.querySelectorAll('[data-slot="masonry-item"]')).toHaveLength(1);
    expect(screen.getByText("Only card")).toBeTruthy();
  });

  it("uses one column on narrow screens and the requested count above", () => {
    const { container, rerender } = render(<Masonry columns={2}>x</Masonry>);
    const root = container.querySelector('[data-slot="masonry"]') as HTMLElement;

    expect(root.className).toContain("md:columns-2");
    expect(root.dataset.columns).toBe("2");

    rerender(<Masonry columns={1}>x</Masonry>);
    expect(root.className).not.toContain("md:columns-2");
  });
});
