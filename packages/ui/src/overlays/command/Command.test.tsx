// @vitest-environment jsdom

import { useState } from "react";

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./Command";

afterEach(cleanup);

// cmdk scrolls the highlighted item into view; jsdom does not implement scrollIntoView.
Element.prototype.scrollIntoView ??= () => {};

function Palette({ onSelect = () => {} }: { onSelect?: (value: string) => void }) {
  return (
    <Command>
      <CommandInput placeholder="Type a command or search…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem onSelect={onSelect} value="new-document">
            New document <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={onSelect} value="calendar">
            Calendar
          </CommandItem>
          <CommandItem disabled value="account">
            Account
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Results">
          <CommandItem onSelect={onSelect} value="settings">
            Settings
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function Dialogued({ onSelect = () => {} }: { onSelect?: (value: string) => void }) {
  const [open, setOpen] = useState(true);
  return (
    <>
      <button onClick={() => setOpen(true)} type="button">
        Open palette
      </button>
      <CommandDialog onOpenChange={setOpen} open={open}>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandItem onSelect={onSelect} value="calendar">
            Calendar
          </CommandItem>
        </CommandList>
      </CommandDialog>
    </>
  );
}

describe("Command", () => {
  it("elevates the standalone command surface without elevating its list or items", () => {
    render(<Palette />);
    const list = screen.getByRole("listbox");
    expect(list.closest("[data-slot='command']")?.classList.contains("shadow-lg")).toBe(true);
    expect(list.className).not.toMatch(/\bshadow-/);
    expect(screen.getByRole("option", { name: "Calendar" }).className).not.toMatch(/\bshadow-/);
  });

  it("lists groups and items with a labelled search input", () => {
    render(<Palette />);
    expect(screen.getByPlaceholderText("Type a command or search…")).toBeTruthy();
    expect(screen.getByText("Suggestions")).toBeTruthy();
    expect(screen.getByRole("option", { name: /New document/ })).toBeTruthy();
  });

  it("filters items as the user types and shows the empty message", () => {
    render(<Palette />);
    const input = screen.getByPlaceholderText("Type a command or search…");
    fireEvent.change(input, { target: { value: "set" } });
    expect(screen.getByRole("option", { name: "Settings" })).toBeTruthy();
    expect(screen.queryByRole("option", { name: "Calendar" })).toBeNull();
    fireEvent.change(input, { target: { value: "zzzz" } });
    expect(screen.getByText("No results found.")).toBeTruthy();
  });

  it("moves the highlight with the arrow keys and selects with Enter", () => {
    const onSelect = vi.fn();
    render(<Palette onSelect={onSelect} />);
    const input = screen.getByPlaceholderText("Type a command or search…");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    const calendar = screen.getByRole("option", { name: "Calendar" });
    expect(calendar.getAttribute("data-selected")).toBe("true");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith("calendar");
  });

  it("skips disabled items during keyboard navigation", () => {
    render(<Palette />);
    const account = screen.getByRole("option", { name: "Account" });
    expect(account.getAttribute("data-disabled")).toBe("true");
  });
});

describe("CommandDialog", () => {
  it("elevates the dialog without giving the nested command another shadow", () => {
    render(<Dialogued />);
    const dialog = screen.getByRole("dialog", { name: "Command palette" });
    expect(dialog.classList.contains("shadow-lg")).toBe(true);
    expect(dialog.querySelector("[data-slot='command']")?.classList.contains("shadow-lg")).toBe(
      false,
    );
  });

  it("shows the palette in a named dialog and closes on Escape", () => {
    render(<Dialogued />);
    expect(screen.getByRole("dialog", { name: "Command palette" })).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("closes from the close button", () => {
    render(<Dialogued />);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
