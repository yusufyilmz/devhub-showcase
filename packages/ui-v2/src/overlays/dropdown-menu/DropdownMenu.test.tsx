// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { IconButton } from "../../actions/icon-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu";

afterEach(cleanup);

function Example({ onArchive = () => {} }: { onArchive?: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton aria-label="Document actions" variant="ghost">
          <span aria-hidden>…</span>
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent label="Document">
        <DropdownMenuItem onSelect={() => {}} shortcut="⌘D">
          Duplicate
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={onArchive}>Archive</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive disabled onSelect={() => {}}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Radix opens menus on pointer down, not click. */
function openMenu(trigger: HTMLElement) {
  fireEvent.pointerDown(trigger, { button: 0, ctrlKey: false, pointerType: "mouse" });
}

describe("DropdownMenu", () => {
  it("uses the live menu surface: rounded panel, top glow and primary-tinted highlight", async () => {
    render(<Example />);
    openMenu(screen.getByRole("button", { name: "Document actions" }));
    const menu = await screen.findByRole("menu");
    expect(menu.className).toContain("rounded-[26px]");
    expect(menu.className).toContain("bg-radial-[ellipse_125%_225px_at_top]");
    const item = screen.getByRole("menuitem", { name: "Archive" });
    expect(item.className).toContain("min-h-10");
    expect(item.className).toContain("data-highlighted:bg-primary/12");
    expect(item.className).toContain("data-highlighted:text-primary");
  });

  it("opens from the trigger and lists its items", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Document actions" });
    openMenu(trigger);
    expect(await screen.findByRole("menu")).toBeTruthy();
    expect(screen.getAllByRole("menuitem").map((item) => item.textContent)).toEqual([
      "Duplicate⌘D",
      "Archive",
      "Delete",
    ]);
  });

  it("opens with the keyboard and moves between items with the arrow keys", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Document actions" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const items = await screen.findAllByRole("menuitem");
    const duplicate = items[0] as HTMLElement;
    const archive = items[1] as HTMLElement;
    await waitFor(() => expect(document.activeElement).toBe(duplicate));
    fireEvent.keyDown(duplicate, { key: "ArrowDown" });
    await waitFor(() => expect(document.activeElement).toBe(archive));
  });

  it("runs the chosen item and closes the menu", async () => {
    const onArchive = vi.fn();
    render(<Example onArchive={onArchive} />);
    openMenu(screen.getByRole("button", { name: "Document actions" }));
    fireEvent.click(await screen.findByRole("menuitem", { name: "Archive" }));
    expect(onArchive).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("does not run a disabled item", async () => {
    const onArchive = vi.fn();
    render(<Example onArchive={onArchive} />);
    openMenu(screen.getByRole("button", { name: "Document actions" }));
    const deleteItem = await screen.findByRole("menuitem", { name: "Delete" });
    expect(deleteItem.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(deleteItem);
    expect(onArchive).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeTruthy();
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<Example />);
    const trigger = screen.getByRole("button", { name: "Document actions" });
    trigger.focus();
    openMenu(trigger);
    const menu = await screen.findByRole("menu");
    fireEvent.keyDown(menu, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });
});
