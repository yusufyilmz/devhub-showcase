import type { Meta, StoryObj } from "@storybook/react-vite";

import { calendarEvents } from "../story-events";
import { EventCalendar } from "./EventCalendar";

const meta = {
  args: {
    events: calendarEvents,
    onAddEvent: () => {},
    onOpenDay: () => {},
    onOpenEvent: () => {},
    selectedDate: "2026-12-09",
    timezone: "Europe/Madrid",
    today: "2026-12-06",
    view: "month",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
    view: { control: "inline-radio", options: ["month", "week", "day"] },
  },
  component: EventCalendar,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Planning/Event Calendar",
} satisfies Meta<typeof EventCalendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WeekView: Story = { args: { view: "week" } };
export const DayView: Story = { args: { view: "day" } };
export const Compact: Story = {
  args: { layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
};

export const CompactDay: Story = { ...Compact, args: { layout: "compact", view: "day" } };
export const CompactWeek: Story = { ...Compact, args: { layout: "compact", view: "week" } };
