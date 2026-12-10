import type { Meta, StoryObj } from "@storybook/react-vite";
import { Utensils } from "lucide-react";
import { fn } from "storybook/test";

import { SchedulingActivityRow } from "./SchedulingActivityRow";

const meta = {
  args: {
    description: "Chicken & quinoa bowl",
    icon: <Utensils />,
    layout: "wide",
    onOpen: fn(),
    state: "pending",
    time: "13:00",
    title: "Lunch",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
    state: { control: "inline-radio", options: ["pending", "completed"] },
  },
  component: SchedulingActivityRow,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Scheduling Activity Row",
} satisfies Meta<typeof SchedulingActivityRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[640px] max-w-full flex-col gap-(--spacing-s)">
      <SchedulingActivityRow {...args} layout="wide" state="pending" />
      <SchedulingActivityRow {...args} layout="wide" state="completed" />
      <SchedulingActivityRow {...args} layout="compact" state="pending" />
      <SchedulingActivityRow {...args} layout="compact" state="completed" />
    </div>
  ),
};
