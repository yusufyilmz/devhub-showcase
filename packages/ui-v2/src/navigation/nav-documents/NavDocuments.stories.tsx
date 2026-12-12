import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight, FileText, FolderOpen, X } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";

import { DropdownMenuItem, DropdownMenuSeparator } from "../../overlays/dropdown-menu";
import { NavDocuments } from "./NavDocuments";

const menu = (
  <>
    <DropdownMenuItem icon={<FolderOpen />}>Open</DropdownMenuItem>
    <DropdownMenuItem icon={<ArrowUpRight />}>Share</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive icon={<X />}>
      Delete
    </DropdownMenuItem>
  </>
);

const meta = {
  args: {
    items: [
      { href: "#brief", icon: <FileText />, menu, name: "Project brief" },
      { href: "#notes", icon: <FileText />, menu, name: "Design notes" },
      { href: "#plan", icon: <FileText />, menu, name: "Delivery plan" },
    ],
    more: { href: "#documents" },
  },
  component: NavDocuments,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Nav Documents",
} satisfies Meta<typeof NavDocuments>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const KeyboardActions: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "More actions for Project brief" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => expect(screen.getByRole("menuitem", { name: "Open" })).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
