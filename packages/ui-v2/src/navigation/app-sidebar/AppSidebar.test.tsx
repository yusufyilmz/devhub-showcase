// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SidebarNavRow } from "../sidebar-nav-row";
import { AppSidebar } from "./AppSidebar";

describe("AppSidebar", () => {
  afterEach(cleanup);

  it("labels the sidebar and keeps row labels for screen readers in the icon rail", () => {
    const { rerender } = render(
      <AppSidebar aria-label="Main navigation" state="expanded">
        <SidebarNavRow href="/playground" icon={<span>i</span>} label="Playground" />
      </AppSidebar>,
    );

    expect(screen.getByRole("complementary", { name: "Main navigation" })).toBeTruthy();
    expect(screen.getByText("Playground").className).not.toContain("sr-only");

    rerender(
      <AppSidebar aria-label="Main navigation" state="icon">
        <SidebarNavRow href="/playground" icon={<span>i</span>} label="Playground" />
      </AppSidebar>,
    );

    expect(screen.getByText("Playground").className).toContain("sr-only");
    expect(screen.getByRole("complementary").getAttribute("data-state")).toBe("icon");
  });
});
