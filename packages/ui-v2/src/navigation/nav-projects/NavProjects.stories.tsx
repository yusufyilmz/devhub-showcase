import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowUpRight, FolderOpen, Map as MapIcon, PieChart, SquareDashed, X } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";

import { DropdownMenuItem, DropdownMenuSeparator } from "../../overlays/dropdown-menu";
import { NavProjects } from "./NavProjects";

const menu = (
  <>
    <DropdownMenuItem icon={<FolderOpen />}>View Project</DropdownMenuItem>
    <DropdownMenuItem icon={<ArrowUpRight />}>Share Project</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive icon={<X />}>
      Delete Project
    </DropdownMenuItem>
  </>
);

const meta = {
  args: {
    items: [
      { href: "#design", icon: <SquareDashed />, menu, name: "Design Engineering" },
      { href: "#sales", icon: <PieChart />, menu, name: "Sales & Marketing" },
      { href: "#travel", icon: <MapIcon />, menu, name: "Travel" },
    ],
    label: "Projects",
    more: { href: "#projects" },
  },
  component: NavProjects,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Nav Projects",
} satisfies Meta<typeof NavProjects>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const KeyboardActions: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "More actions for Design Engineering" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () =>
      expect(screen.getByRole("menuitem", { name: "View Project" })).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};
