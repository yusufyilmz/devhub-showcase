import type { Meta, StoryObj } from "@storybook/react-vite";

import { DailySchedule } from "./DailySchedule";

const meta = {
  args: {
    activities: [
      {
        description: "Chicken & quinoa bowl",
        id: "a",
        state: "completed",
        time: "13:00",
        title: "Lunch",
      },
      {
        description: "Upper body",
        id: "b",
        state: "pending",
        time: "18:00",
        title: "Strength session",
      },
    ],
    date: "Tuesday, 8 December",
    layout: "wide",
    title: "Daily schedule",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
  },
  component: DailySchedule,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Planning/DailySchedule",
} satisfies Meta<typeof DailySchedule>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = { args: { activities: [] } };
