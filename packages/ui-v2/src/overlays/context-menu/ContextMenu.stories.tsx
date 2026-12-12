import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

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

const meta = {
  args: {
    onRename: fn(),
  },
  parameters: { layout: "padded" },
  render: ({ onRename }) => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-14 w-96 flex-col justify-center gap-1 rounded-lg border border-border bg-muted px-4 text-sm">
        <span className="font-medium text-foreground">Document canvas</span>
        <span className="text-muted-foreground text-xs">Right-click to open the menu</span>
      </ContextMenuTrigger>
      <ContextMenuContent>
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
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked>Show grid</ContextMenuCheckboxItem>
        <ContextMenuRadioGroup value="compact">
          <ContextMenuRadioItem value="compact">Compact view</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  tags: ["autodocs"],
  title: "UI V2/Overlays/Context Menu",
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
