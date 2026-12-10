import type { Meta, StoryObj } from "@storybook/react-vite";

import { SchedulingDayHeading } from "./SchedulingDayHeading";

const meta = {
  args: { date: "9", state: "default", weekday: "Wed" },
  argTypes: {
    state: { control: "inline-radio", options: ["default", "selected"] },
  },
  component: SchedulingDayHeading,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Scheduling Day Heading",
} satisfies Meta<typeof SchedulingDayHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex gap-(--spacing-l)">
      <SchedulingDayHeading {...args} state="default" />
      <SchedulingDayHeading {...args} state="selected" />
    </div>
  ),
};
