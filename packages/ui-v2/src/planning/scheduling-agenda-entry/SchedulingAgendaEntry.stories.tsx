import type { Meta, StoryObj } from "@storybook/react-vite";

import { SchedulingAgendaEntry } from "./SchedulingAgendaEntry";

const states = ["pending", "completed", "read-only", "busy", "skipped", "focus"] as const;

const meta = {
  args: {
    detail: "Project Atlas · Studio",
    showCompletion: true,
    showDetail: true,
    state: "pending",
    time: "09:00",
    title: "Design review",
  },
  argTypes: {
    state: { control: "select", options: states },
  },
  component: SchedulingAgendaEntry,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Planning/Scheduling Agenda entry",
} satisfies Meta<typeof SchedulingAgendaEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[560px] flex-col gap-(--spacing-xs)">
      {states.map((state) => (
        <SchedulingAgendaEntry key={state} {...args} state={state} stateLabel={state} />
      ))}
    </div>
  ),
};
