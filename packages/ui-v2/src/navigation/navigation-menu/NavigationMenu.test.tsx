// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavigationMenuNavbarItem } from "../navigation-menu-navbar-item";
import { NavigationMenuPanel } from "../navigation-menu-panel";
import { NavigationMenu } from "./NavigationMenu";

describe("NavigationMenu", () => {
  afterEach(cleanup);

  it("labels the menu and opens a panel from its item", () => {
    render(
      <NavigationMenu aria-label="Main">
        <NavigationMenuNavbarItem label="Explore" showChevron value="explore">
          <NavigationMenuPanel>
            <p>Templates and pages</p>
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
      </NavigationMenu>,
    );

    expect(screen.getByRole("navigation", { name: "Main" })).toBeTruthy();
    const trigger = screen.getByRole("button", { name: "Explore" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false, pointerType: "mouse" });
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("Templates and pages")).toBeTruthy();
  });

  it("drops an inline panel below the bar instead of widening the row", () => {
    render(
      <NavigationMenu aria-label="Main" viewport={false}>
        <NavigationMenuNavbarItem label="Explore" value="explore">
          <NavigationMenuPanel>
            <p>Templates and pages</p>
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
      </NavigationMenu>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Explore" }));
    const content = screen.getByText("Templates and pages").parentElement?.parentElement;
    expect(content?.className).toContain("in-data-[viewport=false]:absolute");
  });
});
