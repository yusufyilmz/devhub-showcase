import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { SchedulingAgendaEntry } from "./SchedulingAgendaEntry";

const states = ["pending", "completed", "read-only", "busy", "skipped", "focus"] as const;

const meta = {
  args: {
    detail: "Project Atlas · Studio",
    onOpen: fn(),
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
  title: "UI V2/Planning/Scheduling Agenda Entry",
} satisfies Meta<typeof SchedulingAgendaEntry>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-[560px] max-w-full flex-col gap-(--spacing-xs)">
      {states.map((state) => (
        <SchedulingAgendaEntry key={state} {...args} state={state} stateLabel={state} />
      ))}
    </div>
  ),
};
