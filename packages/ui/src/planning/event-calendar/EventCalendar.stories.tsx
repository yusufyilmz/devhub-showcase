import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { CalendarExample, ScheduleVariants } from "../../forms/calendar/Calendar.examples";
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
  title: "UI/Planning/Event Calendar",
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
      <div className="max-w-[23.4375rem]">
        <Story />
      </div>
    ),
  ],
};

export const CompactDay: Story = { ...Compact, args: { layout: "compact", view: "day" } };
export const CompactWeek: Story = {
  args: { layout: "compact", view: "week" },
  render: ({ events, selectedDate, timezone, today }) => (
    <CalendarExample
      events={events}
      initialDate={selectedDate}
      initialView="week"
      layout="compact"
      timezone={timezone}
      today={today}
    />
  ),
};

export const CompactWithoutAgenda: Story = {
  ...Compact,
  args: {
    footerSummary: "See all scheduled items in the day view",
    layout: "compact",
    onOpenDay: fn(),
    showAgenda: false,
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText("See all scheduled items in the day view")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open day" }));
    await expect(args.onOpenDay).toHaveBeenCalledWith(args.selectedDate);
  },
};

export const AllVariants: Story = {
  render: () => <ScheduleVariants />,
};
