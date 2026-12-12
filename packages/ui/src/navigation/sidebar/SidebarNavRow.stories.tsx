import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutDashboard } from "lucide-react";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
      <div className="w-full max-w-60">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Navigation/Sidebar/Sidebar Nav Row",
} satisfies Meta<typeof SidebarNavRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = { args: { active: true } };

export const WithChevron: Story = { args: { showChevron: true } };

export const IconOnly: Story = { args: { collapsed: true } };

export const KeyboardFocus: Story = {
  args: { collapsed: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Playground" })).toHaveFocus();
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Default", <SidebarNavRow key="default" {...args} />],
        ["Active", <SidebarNavRow key="active" {...args} active />],
        ["With chevron", <SidebarNavRow key="with-chevron" {...args} showChevron />],
        ["Icon only", <SidebarNavRow key="icon-only" {...args} collapsed />],
      ]}
    />
  ),
};
