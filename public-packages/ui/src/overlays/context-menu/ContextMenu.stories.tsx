import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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

function DocumentContextMenu({
  onRename,
  section = "all",
}: {
  onRename?: () => void;
  section?: "all" | "actions" | "view";
}) {
  const [grid, setGrid] = useState(true);
  const [density, setDensity] = useState("compact");
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex min-h-14 w-full max-w-96 flex-col justify-center gap-xs rounded-lg border border-border bg-muted px-md text-sm">
        <span className="font-medium text-foreground">
          {section === "view" ? "View settings" : "Document canvas"}
        </span>
        <span className="text-muted-foreground text-xs">Right-click to open the menu</span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        {section !== "view" && (
          <>
            <ContextMenuItem onSelect={onRename}>
              Rename <ContextMenuShortcut>⌘R</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSub>
              <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
              <ContextMenuSubContent>
                <ContextMenuItem>Personal</ContextMenuItem>
                <ContextMenuItem>Shared projects</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuItem disabled>Duplicate</ContextMenuItem>
          </>
        )}
        {section === "all" && <ContextMenuSeparator />}
        {section !== "actions" && (
          <>
            <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
              Show grid
            </ContextMenuCheckboxItem>
            <ContextMenuRadioGroup onValueChange={setDensity} value={density}>
              <ContextMenuRadioItem value="compact">Compact view</ContextMenuRadioItem>
              <ContextMenuRadioItem value="comfortable">Comfortable view</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </>
        )}
        {section !== "view" && (
          <>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </>
        )}
      </ContextMenuContent>
    </ContextMenu>
  );
}

const meta = {
  args: { onRename: fn() },
  parameters: { layout: "padded" },
  render: (args) => <DocumentContextMenu {...args} />,
  tags: ["autodocs"],
  title: "UI/Overlays/Context Menu",
} satisfies Meta<{ onRename?: () => void }>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Interaction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.pointer({ keys: "[MouseRight]", target: canvas.getByText("Document canvas") });
    const menu = await within(document.body).findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());
    await userEvent.click(within(menu).getByRole("menuitem", { name: /Rename/ }));
    expect(args.onRename).toHaveBeenCalledTimes(1);
  },
};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.pointer({ keys: "[MouseRight]", target: canvas.getByText("Document canvas") });
    await waitFor(async () => expect(await within(document.body).findByRole("menu")).toBeVisible());
  },
};

export const AllVariants: Story = {
  render: ({ onRename }) => (
    <VariantGallery
      variants={[
        [
          "Commands, shortcut and submenu",
          <DocumentContextMenu
            key="commands-shortcut-and-submenu"
            onRename={onRename}
            section="actions"
          />,
        ],
        [
          "Checkbox and radio items",
          <DocumentContextMenu key="checkbox-and-radio-items" section="view" />,
        ],
      ]}
    />
  ),
};
