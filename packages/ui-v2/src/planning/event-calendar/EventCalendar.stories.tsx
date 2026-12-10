import type { Meta, StoryObj } from "@storybook/react-vite";

import { EventCalendar } from "./EventCalendar";

const days = [
  { date: "7", events: [], weekday: "Mon" },
  { date: "8", events: ["Leg day"], weekday: "Tue" },
  { date: "9", events: ["Design review", "Project planning"], weekday: "Wed" },
  { date: "10", events: [], weekday: "Thu" },
  { date: "11", events: ["Focus time"], weekday: "Fri" },
  { date: "12", events: [], weekday: "Sat" },
  { date: "13", events: [], weekday: "Sun" },
];

const meta = {
  args: {
    days,
    footerContext: "Wednesday, 9 December · 2 events",
    selectedIndex: 2,
    title: "December 2026",
    view: "month",
  },
  argTypes: {
    view: { control: "inline-radio", options: ["month", "week", "day"] },
  },
  component: EventCalendar,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Planning/EventCalendar",
} satisfies Meta<typeof EventCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DayView: Story = {
  args: { days: [days[2] as (typeof days)[number]], selectedIndex: 0, view: "day" },
};
