import type { Meta, StoryObj } from "@storybook/react-vite";

import { Skeleton } from "./Skeleton";

const meta = {
  args: { shape: "line" },
  argTypes: {
    shape: { control: "select", options: ["line", "block", "circle"] },
  },
  component: Skeleton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Feedback/Skeleton",
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Skeleton shape="line" />
      <Skeleton shape="block" />
      <Skeleton shape="circle" />
    </div>
  ),
};
