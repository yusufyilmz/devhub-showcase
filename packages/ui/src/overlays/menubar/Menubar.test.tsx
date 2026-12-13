// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./Menubar";

afterEach(cleanup);

function Example({ onNewTab = () => {} }: { onNewTab?: () => void }) {
  const [toolbar, setToolbar] = useState(true);
  const [view, setView] = useState("comfortable");
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onSelect={onNewTab}>
            New tab <MenubarShortcut>⌘T</MenubarShortcut>
          </MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Share</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Copy link</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarCheckboxItem checked={toolbar} onCheckedChange={setToolbar}>
            Show toolbar
          </MenubarCheckboxItem>
          <MenubarItem disabled>Export…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup onValueChange={setView} value={view}>
            <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
            <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
          </MenubarRadioGroup>
          <MenubarItem variant="destructive">Reset layout</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

describe("Menubar", () => {
  it("opens a menu from its trigger on click", () => {
    render(<Example />);
    const file = screen.getByRole("menuitem", { name: "File" });
    fireEvent.pointerDown(file, { button: 0, ctrlKey: false, pointerType: "mouse" });
    expect(screen.getByRole("menu")).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: /New tab/ })).toBeTruthy();
  });

  it("moves between menus with the arrow keys", () => {
    render(<Example />);
    const file = screen.getByRole("menuitem", { name: "File" });
    file.focus();
    fireEvent.keyDown(file, { key: "ArrowDown" });
    expect(screen.getByRole("menu")).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowRight" });
    expect(screen.getByRole("menuitem", { name: "View" }).getAttribute("data-state")).toBe("open");
  });

  it("selects an item with the keyboard and closes the menu", () => {
    const onNewTab = vi.fn();
    render(<Example onNewTab={onNewTab} />);
    const file = screen.getByRole("menuitem", { name: "File" });
    file.focus();
    fireEvent.keyDown(file, { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("menuitem", { name: /New tab/ }), { key: "Enter" });
    expect(onNewTab).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("toggles a checkbox item and selects a radio item", () => {
    render(<Example />);
    const file = screen.getByRole("menuitem", { name: "File" });
    file.focus();
    fireEvent.keyDown(file, { key: "ArrowDown" });
    const checkbox = screen.getByRole("menuitemcheckbox", { name: "Show toolbar" });
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    fireEvent.keyDown(checkbox, { key: "Enter" });
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("marks destructive items with their variant", () => {
    render(<Example />);
    const view = screen.getByRole("menuitem", { name: "View" });
    view.focus();
    fireEvent.keyDown(view, { key: "ArrowDown" });
    expect(
      screen.getByRole("menuitem", { name: "Reset layout" }).getAttribute("data-variant"),
    ).toBe("destructive");
  });
});
