// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MenuItems } from "./MenuItems";

describe("MenuItems", () => {
  afterEach(cleanup);

  it("marks the current item and calls onSelect for items without a link", () => {
    const onSelect = vi.fn();
    render(
      <MenuItems
        aria-label="Portfolio sections"
        items={[
          { active: true, href: "/about", label: "About" },
          { label: "Skills", onSelect },
        ]}
      />,
    );

    expect(screen.getByRole("navigation", { name: "Portfolio sections" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "About" }).getAttribute("aria-current")).toBe("page");

    fireEvent.click(screen.getByRole("button", { name: "Skills" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
