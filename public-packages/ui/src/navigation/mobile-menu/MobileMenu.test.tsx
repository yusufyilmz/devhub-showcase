// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MenuItems } from "../navigation-menu";
import { MobileMenu } from "./MobileMenu";

describe("MobileMenu", () => {
  afterEach(cleanup);

  it.each([undefined, "start", "center"] as const)("aligns the open panel with %s", (align) => {
    render(
      <MobileMenu align={align} label="Open" onOpenChange={vi.fn()} open>
        Browse
      </MobileMenu>,
    );
    expect(screen.getByRole("dialog").getAttribute("data-align")).toBe(align ?? "end");
  });

  it("asks to open from its trigger and shows the menu when open", () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <MobileMenu label="Open menu" onOpenChange={onOpenChange} open={false}>
        <MenuItems
          aria-label="Sections"
          items={[{ href: "/about", label: "About" }]}
          layout="vertical"
        />
      </MobileMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Open menu" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);
    expect(onOpenChange).toHaveBeenCalledWith(true);

    rerender(
      <MobileMenu label="Open menu" onOpenChange={onOpenChange} open>
        <MenuItems
          aria-label="Sections"
          items={[{ href: "/about", label: "About" }]}
          layout="vertical"
        />
      </MobileMenu>,
    );
    expect(screen.getByRole("link", { name: "About" })).toBeTruthy();
  });

  it("names the panel and offers an explicit close action", () => {
    const onOpenChange = vi.fn();
    render(
      <MobileMenu label="Open menu" onOpenChange={onOpenChange} open>
        <a href="/about">About</a>
      </MobileMenu>,
    );

    expect(screen.getByRole("dialog", { name: "Menu" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
