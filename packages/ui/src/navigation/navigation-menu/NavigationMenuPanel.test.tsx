// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavigationMenuPanel } from "./NavigationMenuPanel";

describe("NavigationMenuPanel", () => {
  afterEach(cleanup);

  it("lays each child out as its own column", () => {
    render(
      <NavigationMenuPanel>
        <section>Destinations</section>
        <section>Resources</section>
      </NavigationMenuPanel>,
    );

    const panel = screen.getByText("Destinations").parentElement;
    expect(panel?.getAttribute("data-slot")).toBe("navigation-menu-panel");
    expect(panel?.children).toHaveLength(2);
    expect(panel?.className).toContain("lg:divide-x");
    // Rounded columns would curl the ends of the divider.
    expect(panel?.className).toContain("[&>*]:rounded-none");
  });
});
