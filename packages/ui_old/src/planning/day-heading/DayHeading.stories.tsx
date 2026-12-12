import type { Meta, StoryObj } from "@storybook/react-vite";

import { DayHeading } from "./DayHeading";

const meta = {
  args: { date: 9, weekday: "Wed" },
  component: DayHeading,
  tags: ["autodocs"],
  title: "UI Old/Planning/Day Heading",
} satisfies Meta<typeof DayHeading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
