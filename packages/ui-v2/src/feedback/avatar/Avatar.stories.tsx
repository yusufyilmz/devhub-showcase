import type { Meta, StoryObj } from "@storybook/react-vite";

import { Avatar } from "./Avatar";

const meta = {
  args: { initials: "AL", showBadge: true, size: "default" },
  argTypes: {
    size: { control: "select", options: ["sm", "default", "lg"] },
  },
  component: Avatar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Feedback/Avatar",
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar initials="AL" showBadge size="sm" />
      <Avatar initials="AL" showBadge />
      <Avatar initials="AL" showBadge size="lg" />
    </div>
  ),
};
