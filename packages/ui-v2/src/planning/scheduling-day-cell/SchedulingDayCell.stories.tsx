import type { Meta, StoryObj } from "@storybook/react-vite";

import { SchedulingDayCell } from "./SchedulingDayCell";

const states = ["default", "today", "selected", "outside"] as const;

const meta = {
  args: {
    date: "9",
    events: ["Design review", "Project planning"],
    moreLabel: "+2 more",
    presentation: "full",
    state: "default",
  },
  argTypes: {
    presentation: { control: "inline-radio", options: ["full", "compact"] },
    state: { control: "select", options: states },
  },
  component: SchedulingDayCell,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI v2/Planning/Scheduling Day cell",
} satisfies Meta<typeof SchedulingDayCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="grid grid-cols-4 gap-(--spacing-s)">
      {states.map((state) => (
        <SchedulingDayCell key={state} {...args} state={state} />
      ))}
      {states.map((state) => (
        <SchedulingDayCell
          key={`compact-${state}`}
          {...args}
          count={2}
          presentation="compact"
          state={state}
        />
      ))}
    </div>
  ),
};
