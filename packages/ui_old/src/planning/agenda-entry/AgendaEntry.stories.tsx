import type { Meta, StoryObj } from "@storybook/react-vite";

import { AgendaEntry } from "./AgendaEntry";

const meta = {
  args: {
    detail: "Project Atlas · Studio",
    state: "pending",
    time: "09:00",
    title: "Design review",
  },
  component: AgendaEntry,
  decorators: [
    (Story) => (
      <div className="w-[560px]">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI Old/Planning/Agenda Entry",
} satisfies Meta<typeof AgendaEntry>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Completed: Story = { args: { state: "completed" } };
export const ReadOnly: Story = { args: { state: "read-only" } };
export const Busy: Story = { args: { state: "busy" } };
export const Skipped: Story = { args: { state: "skipped" } };
export const CalendarEvent: Story = { args: { showCompletion: false } };
