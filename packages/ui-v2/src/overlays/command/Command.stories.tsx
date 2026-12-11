import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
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

const meta = {
  args: {
    onSelect: fn(),
  },
  parameters: { layout: "padded" },
  render: ({ onSelect }) => (
    <div className="w-full max-w-96">
      <Command className="border border-border">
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
    </div>
  ),
  tags: ["autodocs"],
  title: "UI V2/Overlays/Command",
} satisfies Meta<{ onSelect?: (value: string) => void }>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Query: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox"), "settings");
    await expect(canvas.getByRole("option", { name: "Settings" })).toBeVisible();
    await expect(canvas.queryByRole("option", { name: "Calendar" })).toBeNull();
  },
};

export const Empty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByPlaceholderText("Type a command or search…"), "zzzz");
    expect(canvas.getByText("No results found.")).toBeVisible();
  },
};

export const Interaction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("Type a command or search…");
    await userEvent.type(input, "set");
    await userEvent.keyboard("{Enter}");
    expect(args.onSelect).toHaveBeenCalledWith("settings");
  },
};

function PaletteDemo({ onSelect }: { onSelect?: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        Open command palette
      </Button>
      <CommandDialog onOpenChange={setOpen} open={open}>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem
              onSelect={(value) => {
                onSelect?.(value);
                setOpen(false);
              }}
              value="new-document"
            >
              New document <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
            <CommandItem disabled value="account">
              Account
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

export const InDialog: Story = {
  parameters: { layout: "centered" },
  render: (args) => <PaletteDemo onSelect={args.onSelect} />,
};

export const DialogInteraction: Story = {
  ...InDialog,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open command palette" });
    const portal = within(document.body);
    await userEvent.click(trigger);
    const dialog = within(await portal.findByRole("dialog", { name: "Command palette" }));
    const query = dialog.getByRole("combobox");
    await expect(query).toHaveFocus();
    await userEvent.type(query, "zzzz");
    await expect(dialog.getByText("No results found.")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(portal.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
