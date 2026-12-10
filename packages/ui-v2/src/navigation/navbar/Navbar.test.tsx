// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Navbar } from "./Navbar";

describe("Navbar", () => {
  afterEach(cleanup);

  it("keeps the menu on desktop and swaps it for the mobile menu on mobile", () => {
    const { rerender } = render(
      <Navbar
        actions={<button type="button">Theme</button>}
        brand={<span>Portfolio</span>}
        mobileMenu={<button type="button">Open menu</button>}
        viewport="desktop"
      >
        <nav aria-label="Sections">About</nav>
      </Navbar>,
    );

    expect(screen.getByText("About")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Open menu" })).toBeNull();

    rerender(
      <Navbar
        actions={<button type="button">Theme</button>}
        brand={<span>Portfolio</span>}
        mobileMenu={<button type="button">Open menu</button>}
        viewport="mobile"
      >
        <nav aria-label="Sections">About</nav>
      </Navbar>,
    );

    expect(screen.queryByText("About")).toBeNull();
    expect(screen.getByRole("button", { name: "Open menu" })).toBeTruthy();
    expect(screen.getByRole("banner").getAttribute("data-viewport")).toBe("mobile");
  });
});
