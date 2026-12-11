import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrainingWeekDay } from "./TrainingWeekDay";

const meta = {
  args: { date: "8", plan: "Leg day", selected: false, size: "wide", weekday: "Tue" },
  argTypes: {
    selected: { control: "boolean" },
    size: { control: "inline-radio", options: ["wide", "compact"] },
  },
  component: TrainingWeekDay,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Training Week Day",
} satisfies Meta<typeof TrainingWeekDay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = { args: { selected: true } };

export const Compact: Story = { args: { size: "compact" } };

export const CompactSelected: Story = { args: { selected: true, size: "compact" } };
