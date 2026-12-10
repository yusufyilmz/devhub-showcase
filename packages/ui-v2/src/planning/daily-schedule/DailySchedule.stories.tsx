import type { Meta, StoryObj } from "@storybook/react-vite";
import { Coffee, Droplet, Dumbbell, Utensils } from "lucide-react";

import { DailySchedule } from "./DailySchedule";

const meta = {
  args: {
    activities: [
      {
        description: "Meal",
        icon: <Coffee />,
        id: "a",
        state: "completed",
        time: "08:00",
        title: "Breakfast",
      },
      {
        description: "Reminder",
        icon: <Droplet />,
        id: "b",
        state: "completed",
        time: "11:30",
        title: "Water",
      },
      {
        description: "Chicken & quinoa bowl",
        icon: <Utensils />,
        id: "c",
        time: "13:00",
        title: "Lunch",
      },
      {
        description: "Lower-body strength",
        icon: <Dumbbell />,
        id: "d",
        time: "18:00",
        title: "Leg workout",
      },
      { description: "Meal", icon: <Utensils />, id: "e", time: "20:00", title: "Dinner" },
    ],
    layout: "wide",
    onAddActivity: () => {},
    onOpenActivity: () => {},
    title: "Daily schedule",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
  },
  component: DailySchedule,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Daily Schedule",
} satisfies Meta<typeof DailySchedule>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Compact: Story = {
  args: { layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const Empty: Story = { args: { activities: [] } };
