import type { Meta, StoryObj } from "@storybook/react-vite";

import { Event } from "./Event";

const meta = {
  args: { title: "Design review" },
  component: Event,
  tags: ["autodocs"],
  title: "UI Old/Planning/Event",
} satisfies Meta<typeof Event>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Chip: Story = { args: { presentation: "chip" } };
export const Block: Story = {
  args: { context: "Project Atlas · Studio", presentation: "block", time: "09:00–10:00" },
};
export const Focus: Story = {
  args: { className: "ring-[3px] ring-ring/50", presentation: "chip" },
};

export const BlockFocus: Story = {
  args: { ...Block.args, className: "ring-[3px] ring-ring/50" },
};
