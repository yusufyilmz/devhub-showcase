import type { Meta, StoryObj } from "@storybook/react-vite";

import { DayCell } from "./DayCell";

const events = [
  { id: "1", title: "09:00 Review" },
  { id: "2", title: "11:00 Planning" },
  { id: "3", title: "15:00 Demo" },
];

const meta = {
  args: { date: 9, events, presentation: "full", state: "default" },
  component: DayCell,
  decorators: [
    (Story) => (
      <div className="grid w-[148px]">
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  title: "UI Old/Planning/Day Cell",
} satisfies Meta<typeof DayCell>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Today: Story = { args: { date: 6, events: [], state: "today" } };
export const Selected: Story = { args: { state: "selected" } };
export const Outside: Story = { args: { date: 30, events: [], state: "outside" } };
export const Compact: Story = { args: { events: events.slice(0, 2), presentation: "compact" } };
