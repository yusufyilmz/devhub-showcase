// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Toolbar } from "./Toolbar";

describe("Toolbar", () => {
  afterEach(cleanup);

  it("keeps controls in the ordinary tab order inside a named group", () => {
    render(
      <Toolbar aria-label="Page actions">
        <button type="button">Preview</button>
        <a href="/pages">All pages</a>
      </Toolbar>,
    );

    const group = screen.getByRole("group", { name: "Page actions" });
    expect([...group.children].map((child) => child.textContent)).toEqual(["Preview", "All pages"]);
    expect(screen.getByRole("button", { name: "Preview" }).tabIndex).toBe(0);
    expect(screen.getByRole("link", { name: "All pages" }).tabIndex).toBe(0);
  });
});
