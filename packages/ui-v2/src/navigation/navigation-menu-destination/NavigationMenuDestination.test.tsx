// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavigationMenu } from "../navigation-menu";
import { NavigationMenuNavbarItem } from "../navigation-menu-navbar-item";
import { NavigationMenuPanel } from "../navigation-menu-panel";
import { NavigationMenuDestination } from "./NavigationMenuDestination";

const HostLink = ({ href, ...props }: { href: string }) => (
  <a data-host="true" href={href} {...props} />
);

describe("NavigationMenuDestination", () => {
  afterEach(cleanup);

  it("renders a link to its destination with a description", () => {
    render(
      <NavigationMenu aria-label="Main">
        <NavigationMenuNavbarItem label="Explore" value="explore">
          <NavigationMenuPanel>
            <NavigationMenuDestination
              description="Start with a complete page."
              href="/templates"
              title="Templates"
            />
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
      </NavigationMenu>,
    );

    fireEvent.pointerDown(screen.getByRole("button", { name: "Explore" }), {
      button: 0,
      ctrlKey: false,
      pointerType: "mouse",
    });
    fireEvent.click(screen.getByRole("button", { name: "Explore" }));

    const link = screen.getByRole("link", { name: /Templates/ });
    expect(link.getAttribute("href")).toBe("/templates");
    expect(link.textContent).toContain("Start with a complete page.");
  });

  it("renders through the host link component", () => {
    render(
      <NavigationMenu aria-label="Main">
        <NavigationMenuNavbarItem label="Docs" value="docs">
          <NavigationMenuPanel>
            <NavigationMenuDestination
              href="/docs"
              linkAs={HostLink}
              presentation="quiet"
              title="Guide"
            />
          </NavigationMenuPanel>
        </NavigationMenuNavbarItem>
      </NavigationMenu>,
    );

    fireEvent.pointerDown(screen.getByRole("button", { name: "Docs" }), {
      button: 0,
      ctrlKey: false,
      pointerType: "mouse",
    });
    fireEvent.click(screen.getByRole("button", { name: "Docs" }));

    expect(screen.getByRole("link", { name: /Guide/ }).getAttribute("data-host")).toBe("true");
  });
});
