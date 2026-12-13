import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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

function EditorMenubar({
  onNewTab,
  section = "all",
}: {
  onNewTab?: () => void;
  section?: "all" | "actions" | "view";
}) {
  const [toolbar, setToolbar] = useState(true);
  const [density, setDensity] = useState("compact");
  return (
    <Menubar>
      {section !== "view" && (
        <>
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
                  <MenubarItem>Send a copy</MenubarItem>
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
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Undo</MenubarItem>
              <MenubarItem>Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </>
      )}
      {section !== "actions" && (
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarRadioGroup onValueChange={setDensity} value={density}>
              <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
              <MenubarRadioItem value="compact">Compact view</MenubarRadioItem>
            </MenubarRadioGroup>
            <MenubarSeparator />
            <MenubarItem variant="destructive">Reset layout</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      )}
      {section === "all" && (
        <MenubarMenu>
          <MenubarTrigger>Help</MenubarTrigger>
        </MenubarMenu>
      )}
    </Menubar>
  );
}

const meta = {
  args: { onNewTab: fn() },
  parameters: { layout: "padded" },
  render: (args) => <EditorMenubar {...args} />,
  tags: ["autodocs"],
  title: "UI/Overlays/Menubar",
} satisfies Meta<{ onNewTab?: () => void }>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Interaction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const file = canvas.getByRole("menuitem", { name: "File" });
    await userEvent.click(file);
    const menu = await within(document.body).findByRole("menu");
    await userEvent.click(within(menu).getByRole("menuitem", { name: /New tab/ }));
    expect(args.onNewTab).toHaveBeenCalledTimes(1);
  },
};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }));
    const menu = await within(document.body).findByRole("menu");
    await waitFor(() => expect(menu).toBeVisible());
    await expect(menu).toHaveClass("shadow-lg");
  },
};

export const Submenu: Story = {
  play: async ({ canvas, userEvent }) => {
    const body = within(document.body);
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }));
    await userEvent.hover(await body.findByRole("menuitem", { name: "Share" }));
    const item = await body.findByRole("menuitem", { name: "Copy link" });
    const panel = item.closest('[role="menu"]');
    await expect(panel).toHaveClass("shadow-lg");
    await waitFor(() => {
      expect(item).toBeVisible();
      const bounds = panel?.getBoundingClientRect();
      expect(bounds?.left).toBeGreaterThanOrEqual(0);
      expect(bounds?.right).toBeLessThanOrEqual(window.innerWidth);
    });
  },
};

export const AllVariants: Story = {
  render: ({ onNewTab }) => (
    <VariantGallery
      variants={[
        [
          "Commands, shortcuts and submenu",
          <EditorMenubar
            key="commands-shortcuts-and-submenu"
            onNewTab={onNewTab}
            section="actions"
          />,
        ],
        [
          "Radio choices and destructive action",
          <EditorMenubar key="radio-choices-and-destructive-action" section="view" />,
        ],
      ]}
    />
  ),
};
