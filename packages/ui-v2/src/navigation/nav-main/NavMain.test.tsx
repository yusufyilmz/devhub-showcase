// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SidebarCollapsedContext } from "../sidebar-nav-row/SidebarNavRow";
import { NavMain } from "./NavMain";

const items = [
  { href: "/overview", title: "Overview" },
  {
    items: [
      { href: "/playground/history", title: "History" },
      { href: "/playground/starred", title: "Starred" },
    ],
    title: "Playground",
  },
];

describe("NavMain", () => {
  afterEach(cleanup);

  it("reveals sub-links when a group with sub-links is opened", () => {
    render(<NavMain items={items} label="Platform" />);

    expect(screen.getByRole("region", { name: "Platform" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Overview" }).getAttribute("href")).toBe("/overview");
    expect(screen.queryByRole("link", { name: "History" })).toBeNull();

    const trigger = screen.getByRole("button", { name: "Playground" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "History" }).getAttribute("href")).toBe(
      "/playground/history",
    );
  });

  it("keeps sub-links reachable from a menu in the icon rail", () => {
    render(
      <SidebarCollapsedContext.Provider value>
        <NavMain items={items} label="Platform" />
      </SidebarCollapsedContext.Provider>,
    );

    fireEvent.keyDown(screen.getByRole("button", { name: "Playground" }), { key: "Enter" });

    expect(screen.getByRole("menuitem", { name: "History" }).getAttribute("href")).toBe(
      "/playground/history",
    );
  });
});
