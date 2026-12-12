import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActivityRow } from "./ActivityRow";

const meta = {
  args: {
    completed: false,
    description: "Chicken & quinoa bowl",
    time: "13:00",
    title: "Lunch",
  },
  component: ActivityRow,
  tags: ["autodocs"],
  title: "UI Old/Planning/Activity Row",
} satisfies Meta<typeof ActivityRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Completed: Story = { args: { completed: true } };
export const Compact: Story = { args: { layout: "compact" } };
export const CompactCompleted: Story = { args: { completed: true, layout: "compact" } };
