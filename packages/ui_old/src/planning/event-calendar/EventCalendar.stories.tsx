import type { Meta, StoryObj } from "@storybook/react-vite";

import { EventCalendar } from "./EventCalendar";

const events = [
  { date: "2026-12-07", hour: 9, id: "a", time: "09:00", title: "Kickoff" },
  { date: "2026-12-08", hour: 10, id: "b", time: "10:00", title: "Code review" },
  { date: "2026-12-09", hour: 9, id: "c", time: "09:00", title: "Review" },
  { date: "2026-12-09", hour: 11, id: "d", time: "11:00", title: "Planning" },
  { date: "2026-12-09", hour: 14, id: "e", time: "14:00", title: "Demo day" },
  { date: "2026-12-11", hour: 15, id: "f", time: "15:00", title: "Team demo" },
];

const meta = {
  args: {
    events,
    layout: "wide",
    selectedDate: "2026-12-09",
    timezone: "Europe/Madrid",
    today: "2026-12-06",
    view: "month",
  },
  component: EventCalendar,
  id: "ui-old-planning-event-calendar",
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI Old/Planning/Event Calendar",
} satisfies Meta<typeof EventCalendar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Month: Story = {};
export const Week: Story = { args: { view: "week" } };
export const Day: Story = { args: { view: "day" } };
export const Compact: Story = { args: { layout: "compact" } };
export const Empty: Story = { args: { events: [] } };
