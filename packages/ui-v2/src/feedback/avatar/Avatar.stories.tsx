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
  title: "UI V2/Feedback/Avatar",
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

const portrait =
  "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23b7cfe0'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%236b8aa3'/%3E%3Cpath d='M6 40c2-10 9-14 14-14s12 4 14 14z' fill='%236b8aa3'/%3E%3C/svg%3E";

export const Image: Story = {
  args: { alt: "Ada Lovelace", src: portrait },
};

export const Appearances: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <div className="flex items-center gap-2" key={size}>
          <Avatar initials="AL" size={size} />
          <Avatar alt="" initials="AL" size={size} src={portrait} />
        </div>
      ))}
    </div>
  ),
};
