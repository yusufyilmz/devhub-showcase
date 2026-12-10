import type { Meta, StoryObj } from "@storybook/react-vite";

import { SchedulingAvailabilityDay } from "./SchedulingAvailabilityDay";

const states = ["available", "split", "unavailable", "invalid"] as const;

const meta = {
  args: {
    day: "Monday",
    layout: "wide",
    state: "available",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
    state: { control: "select", options: states },
  },
  component: SchedulingAvailabilityDay,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Planning/Scheduling Availability day",
} satisfies Meta<typeof SchedulingAvailabilityDay>;

export default meta;
type Story = StoryObj<typeof meta>;

const windows = (
  <>
    <span className="text-sm text-foreground">09:00 to 12:00</span>
    <span className="text-sm text-foreground">13:00 to 17:00</span>
  </>
);

export const Default: Story = {
  args: { children: windows, onAddWindow: () => {} },
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[650px] flex-col gap-(--spacing-s)">
      {states.map((state) => (
        <SchedulingAvailabilityDay key={state} {...args} day="Monday" state={state}>
          {windows}
        </SchedulingAvailabilityDay>
      ))}
    </div>
  ),
};
