import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { Tag } from "./Tag";

const meta = {
  args: { label: "Website", onRemove: fn(), size: "s", variant: "neutral" },
  argTypes: {
    size: { control: "select", options: ["s", "m", "l"] },
    variant: {
      control: "select",
      options: ["neutral", "brand", "danger", "info", "success", "warning"],
    },
  },
  component: Tag,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Feedback/Tag",
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["neutral", "brand", "danger", "info", "success", "warning"] as const).map((variant) => (
        <Tag key={variant} label={variant} variant={variant} />
      ))}
    </div>
  ),
};
