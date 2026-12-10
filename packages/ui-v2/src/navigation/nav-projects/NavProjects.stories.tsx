import type { Meta, StoryObj } from "@storybook/react-vite";
import { Map as MapIcon, PieChart, SquareDashed } from "lucide-react";

import { NavProjects } from "./NavProjects";

const menu = (
  <>
    <button
      className="flex w-full items-center rounded-md px-2 py-1.5 text-sm hover:bg-muted"
      role="menuitem"
      type="button"
    >
      Rename
    </button>
    <button
      className="flex w-full items-center rounded-md px-2 py-1.5 text-sm hover:bg-muted"
      role="menuitem"
      type="button"
    >
      Delete
    </button>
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
  title: "UI v2/Navigation/NavProjects",
} satisfies Meta<typeof NavProjects>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
