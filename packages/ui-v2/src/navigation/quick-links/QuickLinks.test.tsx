// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { QuickLinks } from "./QuickLinks";

describe("QuickLinks", () => {
  afterEach(cleanup);

  it("names the group and keeps its links in order", () => {
    render(
      <QuickLinks aria-label="Quick links" layout="grid">
        <a href="/sites">All sites</a>
        <a href="/billing">Billing</a>
      </QuickLinks>,
    );
    const group = screen.getByRole("navigation", { name: "Quick links" });
    expect(group.getAttribute("data-layout")).toBe("grid");
    expect(Array.from(group.querySelectorAll("a")).map((link) => link.textContent)).toEqual([
      "All sites",
      "Billing",
    ]);
  });

  it("sizes its columns from the container, not the viewport", () => {
    const { rerender } = render(
      <QuickLinks aria-label="Quick links" layout="row">
        <a href="/a">A</a>
      </QuickLinks>,
    );
    expect(screen.getByRole("navigation").className).toContain("@container");
    expect(screen.getByRole("navigation").firstElementChild?.className).toContain(
      "@min-[1050px]:grid-cols-4",
    );
    rerender(
      <QuickLinks aria-label="Quick links" layout="column">
        <a href="/a">A</a>
      </QuickLinks>,
    );
    expect(screen.getByRole("navigation").firstElementChild?.className).toContain("grid-cols-1");
  });
});
