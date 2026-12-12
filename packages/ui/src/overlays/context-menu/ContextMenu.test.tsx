// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ContextMenu";

afterEach(cleanup);

function Example({ onRename = () => {} }: { onRename?: () => void }) {
  const [grid, setGrid] = useState(true);
  const [view, setView] = useState("comfortable");
  return (
    <ContextMenu>
      <ContextMenuTrigger>Document canvas</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onSelect={onRename}>
          Rename <ContextMenuShortcut>⌘R</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Personal</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuItem disabled>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
          Show grid
        </ContextMenuCheckboxItem>
        <ContextMenuRadioGroup onValueChange={setView} value={view}>
          <ContextMenuRadioItem value="comfortable">Comfortable</ContextMenuRadioItem>
          <ContextMenuRadioItem value="compact">Compact</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function openMenu() {
  fireEvent.contextMenu(screen.getByText("Document canvas"), { clientX: 10, clientY: 10 });
  return screen.getByRole("menu");
}

describe("ContextMenu", () => {
  it("opens on right-click with a menu of items", () => {
    render(<Example />);
    const menu = openMenu();
    expect(menu.getAttribute("data-slot")).toBe("context-menu-content");
    expect(screen.getByRole("menuitem", { name: /Rename/ })).toBeTruthy();
  });

  it("selects an item with the keyboard and closes", () => {
    const onRename = vi.fn();
    render(<Example onRename={onRename} />);
    openMenu();
    fireEvent.keyDown(screen.getByRole("menuitem", { name: /Rename/ }), { key: "Enter" });
    expect(onRename).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("marks a disabled item so it cannot be chosen", () => {
    render(<Example />);
    openMenu();
    expect(
      screen.getByRole("menuitem", { name: "Duplicate" }).getAttribute("data-disabled"),
    ).not.toBeNull();
  });

  it("toggles a checkbox item and reports the selected radio item", () => {
    render(<Example />);
    openMenu();
    const checkbox = screen.getByRole("menuitemcheckbox", { name: "Show grid" });
    expect(checkbox.getAttribute("aria-checked")).toBe("true");
    fireEvent.keyDown(checkbox, { key: "Enter" });
    expect(screen.queryByRole("menu")).toBeNull();
    openMenu();
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Show grid" }).getAttribute("aria-checked"),
    ).toBe("false");
    expect(
      screen.getByRole("menuitemradio", { name: "Comfortable" }).getAttribute("aria-checked"),
    ).toBe("true");
  });

  it("closes on Escape", () => {
    render(<Example />);
    openMenu();
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("styles destructive items with their variant", () => {
    render(<Example />);
    openMenu();
    expect(screen.getByRole("menuitem", { name: "Delete" }).getAttribute("data-variant")).toBe(
      "destructive",
    );
  });
});
