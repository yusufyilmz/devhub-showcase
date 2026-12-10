import type { Meta, StoryObj } from "@storybook/react-vite";

import { SchedulingTimeWindow } from "./SchedulingTimeWindow";

const meta = {
  args: {
    endTime: "17:00",
    onRemove: () => {},
    startTime: "09:00",
    state: "default",
    validationMessage: "End time must be after start time.",
  },
  argTypes: {
    state: { control: "inline-radio", options: ["default", "invalid"] },
  },
  component: SchedulingTimeWindow,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Planning/Scheduling Time window",
} satisfies Meta<typeof SchedulingTimeWindow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[420px] flex-col gap-(--spacing-m)">
      <SchedulingTimeWindow {...args} state="default" />
      <SchedulingTimeWindow {...args} endTime="08:00" state="invalid" />
    </div>
  ),
};
