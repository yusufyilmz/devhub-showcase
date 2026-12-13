// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { NavUser } from "./NavUser";
import { Sidebar } from "./Sidebar";
import { SidebarNavRow } from "./SidebarNavRow";
import { TeamSwitcher } from "./TeamSwitcher";

describe("Sidebar", () => {
  afterEach(cleanup);

  it("keeps the rail triggers named without displaying full identities", () => {
    render(
      <Sidebar
        aria-label="Workspace"
        footer={<NavUser email="ada@example.com" initials="AL" name="Ada" />}
        header={<TeamSwitcher logo="S" name="Studio" plan="Enterprise" />}
        state="icon"
      >
        <SidebarNavRow href="/home" icon={<span>H</span>} label="Home" />
      </Sidebar>,
    );

    for (const name of ["Studio", "Ada"]) {
      expect(screen.getByRole("button", { name }).textContent).toContain(name);
    }
    expect(screen.queryByText("Enterprise")).toBeNull();
    expect(screen.queryByText("ada@example.com")).toBeNull();
  });

  it("labels the sidebar and keeps row labels for screen readers in the icon rail", () => {
    const { rerender } = render(
      <Sidebar aria-label="Main navigation" state="expanded">
        <SidebarNavRow href="/playground" icon={<span>i</span>} label="Playground" />
      </Sidebar>,
    );

    expect(screen.getByRole("complementary", { name: "Main navigation" })).toBeTruthy();
    expect(screen.getByText("Playground").className).not.toContain("sr-only");

    rerender(
      <Sidebar aria-label="Main navigation" state="icon">
        <SidebarNavRow href="/playground" icon={<span>i</span>} label="Playground" />
      </Sidebar>,
    );

    expect(screen.getByText("Playground").className).toContain("sr-only");
    expect(screen.getByRole("complementary").getAttribute("data-state")).toBe("icon");
  });
});
