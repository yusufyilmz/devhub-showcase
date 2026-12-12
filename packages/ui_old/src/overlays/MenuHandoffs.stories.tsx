import type { Meta, StoryObj } from "@storybook/react-vite";
import { Ellipsis } from "lucide-react";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../actions/button";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../core/context-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../core/dropdown-menu";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "../navigation/menubar";

const meta = { title: "UI Old/Overlays/Menu Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const DocumentActions: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Document actions" });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    const menu = within(within(canvasElement.ownerDocument.body).getByRole("menu"));
    await expect(menu.getByRole("menuitem", { name: "Rename" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(menu.getByRole("menuitem", { name: "Duplicate" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-label="Document actions" size="icon" variant="outline">
          <Ellipsis aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[204px]">
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem disabled>Move</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
};

export const ContextActions: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Right click document" });
    await userEvent.pointer({ keys: "[MouseRight]", target: trigger });
    const body = within(canvasElement.ownerDocument.body);
    const sub = body.getByRole("menuitem", { name: "Move to" });
    sub.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(body.getByRole("menuitem", { name: "Archive" })).toBeVisible();
    await userEvent.keyboard("{Escape}");
  },
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <Button className="w-[364px] max-w-full" variant="outline">
          Right click document
        </Button>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-[186px]">
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem disabled>Export</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Archive</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked>Show toolbar</ContextMenuCheckboxItem>
        <ContextMenuRadioGroup value="list">
          <ContextMenuRadioItem value="list">List</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const ApplicationMenu: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const file = canvas.getByRole("menuitem", { name: "File" });
    await userEvent.click(file);
    const body = within(canvasElement.ownerDocument.body);
    await expect(body.getByRole("menuitemcheckbox", { name: "Show toolbar" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await userEvent.keyboard("{Escape}");
  },
  render: () => (
    <Menubar className="w-[352px] max-w-full">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent className="w-48">
          <MenubarItem>
            New document<MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>Export</MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Recent files</MenubarSubTrigger>
            <MenubarSubContent className="w-48">
              <MenubarItem>Project notes</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>View all files</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarCheckboxItem checked>Show toolbar</MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      {["Edit", "View", "Help"].map((item) => (
        <MenubarMenu key={item}>
          <MenubarTrigger>{item}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>{item} options</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  ),
};
