import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrainingWeekSelector } from "./TrainingWeekSelector";

const days = [
  { date: "7", plan: "Done", weekday: "Mon" },
  { date: "8", plan: "Leg day", weekday: "Tue" },
  { date: "9", plan: "Upper body", weekday: "Wed" },
  { date: "10", plan: "Rest", weekday: "Thu" },
  { date: "11", plan: "Full body", weekday: "Fri" },
  { date: "12", plan: "Walk", weekday: "Sat" },
  { date: "13", plan: "Rest", weekday: "Sun" },
];

const meta = {
  args: {
    days,
    description: "Leg day",
    eyebrow: "Training week",
    selectedIndex: 1,
    size: "wide",
    title: "Tuesday, 8 December",
  },
  argTypes: {
    selectedIndex: { control: { max: 6, min: 0, type: "number" } },
    size: { control: "inline-radio", options: ["wide", "compact"] },
  },
  component: TrainingWeekSelector,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Training Week Selector",
} satisfies Meta<typeof TrainingWeekSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Compact: Story = {
  args: { size: "compact" },
  globals: { viewport: { isRotated: false, value: "phone" } },
};
