import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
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

function CommandExample({
  onSelect,
  label,
  query = "",
}: {
  onSelect?: (value: string) => void;
  label?: string;
  query?: string;
}) {
  const [search, setSearch] = useState(query);
  return (
    <div className="w-full max-w-96">
      <Command className="border border-border" label={label}>
        <CommandInput
          onValueChange={setSearch}
          placeholder="Type a command or search…"
          value={search}
        />
        <CommandList>
          <CommandEmpty>
            <CommandItem disabled forceMount value="no-matches">
              No results found.
            </CommandItem>
          </CommandEmpty>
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
  );
}

const meta = {
  args: { onSelect: fn() },
  parameters: { layout: "padded" },
  render: (args) => <CommandExample {...args} />,
  tags: ["autodocs"],
  title: "UI/Overlays/Command",
} satisfies Meta<{ onSelect?: (value: string) => void }>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const command = canvas.getByRole("listbox").closest("[data-slot='command']");
    await expect(command).toHaveClass("shadow-lg");
  },
};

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
    const panel = await portal.findByRole("dialog", { name: "Command palette" });
    const dialog = within(panel);
    await expect(panel).toHaveClass("shadow-lg");
    await expect(dialog.getByRole("listbox").closest("[data-slot='command']")).not.toHaveClass(
      "shadow-lg",
    );
    const query = dialog.getByRole("combobox");
    await expect(query).toHaveFocus();
    await userEvent.type(query, "zzzz");
    await waitFor(() => expect(dialog.getByText("No results found.")).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(portal.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const AllVariants: Story = {
  render: ({ onSelect }) => (
    <VariantGallery
      variants={[
        [
          "Suggestions",
          <CommandExample key="suggestions" label="Search suggestions" onSelect={onSelect} />,
        ],
        [
          "Filtered results",
          <CommandExample
            key="filtered-results"
            label="Filtered commands"
            onSelect={onSelect}
            query="settings"
          />,
        ],
        [
          "No matches",
          <CommandExample
            key="no-matches"
            label="Search with no matches"
            onSelect={onSelect}
            query="zzzz"
          />,
        ],
        ["Dialog", <PaletteDemo key="dialog" onSelect={onSelect} />],
      ]}
    />
  ),
};
