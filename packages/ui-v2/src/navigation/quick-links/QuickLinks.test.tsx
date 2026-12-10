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
});
