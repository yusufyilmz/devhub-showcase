// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ScrollArea } from "./ScrollArea";

describe("ScrollArea", () => {
  afterEach(cleanup);

  it("keeps the viewport focusable without a label and exposes no region", () => {
    render(<ScrollArea>Draft overview</ScrollArea>);
    const viewport = screen.getByText("Draft overview");
    expect(viewport.tabIndex).toBe(0);
    expect(viewport.getAttribute("role")).toBeNull();
    expect(viewport.className).toContain("overflow-y-auto");
  });

  it("names the scrollable region when a viewport label is given", () => {
    render(<ScrollArea viewportLabel="Page settings">Draft overview</ScrollArea>);
    const region = screen.getByRole("region", { name: "Page settings" });
    expect(region.tabIndex).toBe(0);
    expect(region.contains(screen.getByText("Draft overview"))).toBe(true);
  });

  it("passes className to the outer frame", () => {
    const { container } = render(<ScrollArea className="h-28">Rows</ScrollArea>);
    expect((container.firstElementChild as HTMLElement).className).toContain("h-28");
  });
});
