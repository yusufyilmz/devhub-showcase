import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutDashboard } from "lucide-react";

import { SidebarNavRow } from "./SidebarNavRow";

const meta = {
  args: {
    href: "#playground",
    icon: <LayoutDashboard />,
    label: "Playground",
  },
  component: SidebarNavRow,
  decorators: [
    (Story) => (
      <div className="w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Navigation/SidebarNavRow",
} satisfies Meta<typeof SidebarNavRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = { args: { active: true } };

export const WithChevron: Story = { args: { showChevron: true } };

export const IconOnly: Story = { args: { collapsed: true } };
