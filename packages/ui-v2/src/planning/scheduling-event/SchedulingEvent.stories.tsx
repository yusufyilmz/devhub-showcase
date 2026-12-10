import type { Meta, StoryObj } from "@storybook/react-vite";

import { SchedulingEvent } from "./SchedulingEvent";

const meta = {
  args: {
    context: "Project Atlas · Studio",
    presentation: "chip",
    state: "default",
    time: "09:00–10:00",
    title: "Design review",
  },
  argTypes: {
    presentation: { control: "inline-radio", options: ["chip", "block"] },
    state: { control: "inline-radio", options: ["default", "focus"] },
  },
  component: SchedulingEvent,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Scheduling Event",
} satisfies Meta<typeof SchedulingEvent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[280px] flex-col gap-(--spacing-s)">
      <SchedulingEvent {...args} presentation="chip" state="default" />
      <SchedulingEvent {...args} presentation="chip" state="focus" />
      <SchedulingEvent {...args} presentation="block" state="default" />
      <SchedulingEvent {...args} presentation="block" state="focus" />
    </div>
  ),
};
