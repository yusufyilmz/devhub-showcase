// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DropdownMenuItem } from "../../overlays/dropdown-menu";
import { SidebarNavigationList } from "./index";

describe("SidebarNavigationList", () => {
  afterEach(cleanup);

  it("supports a density-aware utility list with caller-owned destinations", () => {
    const onSupport = vi.fn();
    render(
      <SidebarNavigationList
        as="ul"
        density="comfortable"
        items={[
          { active: true, href: "/settings", name: "Settings" },
          { name: "Support", onSelect: onSupport },
        ]}
      />,
    );

    expect(screen.getByRole("list").getAttribute("data-density")).toBe("comfortable");
    const link = screen.getByRole("link", { name: "Settings" });
    expect(link.getAttribute("href")).toBe("/settings");
    expect(link.getAttribute("aria-current")).toBe("page");
    fireEvent.click(screen.getByRole("button", { name: "Support" }));
    expect(onSupport).toHaveBeenCalledOnce();
  });

  it("renders a named group and invokes its More action", () => {
    const onSelect = vi.fn();
    render(
      <SidebarNavigationList
        items={[]}
        label="Workspaces"
        more={{ label: "All workspaces", onSelect }}
      />,
    );

    expect(screen.getByRole("region", { name: "Workspaces" })).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "All workspaces" }));
    expect(onSelect).toHaveBeenCalledOnce();
  });

  it("labels documents and opens the action menu for a destination", () => {
    const onRename = vi.fn();
    render(
      <SidebarNavigationList
        items={[
          {
            href: "/docs/brief",
            menu: <DropdownMenuItem onSelect={onRename}>Rename</DropdownMenuItem>,
            name: "Project brief",
          },
        ]}
        label="Documents"
        more={{ href: "/docs" }}
      />,
    );

    expect(screen.getByRole("region", { name: "Documents" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Project brief" }).getAttribute("href")).toBe(
      "/docs/brief",
    );
    expect(screen.getByRole("link", { name: "More" }).getAttribute("href")).toBe("/docs");

    const actions = screen.getByRole("button", { name: "More actions for Project brief" });
    fireEvent.keyDown(actions, { key: "Enter" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Rename" }));
    expect(onRename).toHaveBeenCalledOnce();
  });
});
