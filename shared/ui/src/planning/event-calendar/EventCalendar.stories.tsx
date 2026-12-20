import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { calendarEvents } from "../story-events";
import { EventCalendar } from "./EventCalendar";
import { CalendarExample, ScheduleVariants, WeeklyCalendarExample } from "./EventCalendar.examples";
import { SchedulingDayCell } from "./SchedulingDayCell";
import { SchedulingDayHeading } from "./SchedulingDayHeading";
import { SchedulingEvent } from "./SchedulingEvent";

const meta = {
  component: EventCalendar,
  parameters: { layout: "padded" },
  subcomponents: { SchedulingDayCell, SchedulingDayHeading, SchedulingEvent },
  tags: ["autodocs"],
  title: "UI/Planning/Event Calendar",
} satisfies Meta<typeof EventCalendar>;

export default meta;

const eventCalendarStory = {
  args: {
    events: calendarEvents,
    onAddEvent: () => {},
    onOpenDay: () => {},
    onOpenEvent: () => {},
    selectedDate: "2026-12-09",
    timezone: "Europe/Madrid",
    timezoneLabel: "CET",
    today: "2026-12-06",
    view: "month",
  },
  argTypes: {
    layout: { control: "inline-radio", options: ["wide", "compact"] },
    view: { control: "inline-radio", options: ["month", "week", "day"] },
  },
} satisfies Meta<typeof EventCalendar>;

type EventCalendarStory = StoryObj<typeof eventCalendarStory & { component: typeof EventCalendar }>;

export const Default: EventCalendarStory = { ...eventCalendarStory };
export const WeekView: EventCalendarStory = {
  ...eventCalendarStory,
  args: { ...eventCalendarStory.args, view: "week" },
};
export const DayView: EventCalendarStory = {
  ...eventCalendarStory,
  args: { ...eventCalendarStory.args, view: "day" },
};
export const Compact: EventCalendarStory = {
  ...eventCalendarStory,
  args: { ...eventCalendarStory.args, layout: "compact" },
  decorators: [
    (Story) => (
      <div className="max-w-[23.4375rem]">
        <Story />
      </div>
    ),
  ],
};

export const CompactDay: EventCalendarStory = {
  ...Compact,
  args: { ...eventCalendarStory.args, layout: "compact", view: "day" },
};
export const CompactWeek: EventCalendarStory = {
  ...eventCalendarStory,
  args: { ...eventCalendarStory.args, layout: "compact", view: "week" },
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

export const CompactWithoutAgenda: EventCalendarStory = {
  ...eventCalendarStory,
  ...Compact,
  args: {
    ...eventCalendarStory.args,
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

export const WeeklyOverview: EventCalendarStory = {
  ...eventCalendarStory,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  parameters: { layout: "fullscreen", pageCanvas: true },
  render: () => <WeeklyCalendarExample />,
};

export const WeeklyOverviewInteraction: EventCalendarStory = {
  ...eventCalendarStory,
  ...WeeklyOverview,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("7–13 December")).toBeVisible();
    await expect(canvas.getByText("4 items")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open Design review" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Design review");
    const task = canvas.getByRole("checkbox", { name: "Complete Prepare release" });
    await userEvent.click(task);
    await expect(task).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: /Thursday, 10 December/ }));
    await expect(canvas.getByText("0 items")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "New event" }));
    await expect(canvas.getByText("1 item")).toBeVisible();
    await userEvent.click(canvas.getByRole("radio", { name: "Month" }));
    await expect(canvas.getByText("December 2026")).toBeVisible();
  },
};

export const MoveEvent: EventCalendarStory = {
  ...WeekView,
  args: {
    ...eventCalendarStory.args,
    events: [{ date: "2026-12-09", hour: 9, id: "design", title: "Design review" }],
    onMoveEvent: fn(),
    view: "week",
  },
  play: async ({ args, canvas, canvasElement }) => {
    const source = canvas.getByRole("button", { name: /Design review/ }).closest("[draggable]");
    const target = canvasElement.querySelector(
      '[data-date="2026-12-10"] [data-calendar-hour="10"]',
    );
    if (!(source instanceof HTMLElement) || !(target instanceof HTMLElement)) {
      throw new Error("The event or target time is missing from the week view.");
    }
    const dataTransfer = new DataTransfer();
    source.dispatchEvent(new DragEvent("dragstart", { bubbles: true, dataTransfer }));
    await expect(dataTransfer.types).toHaveLength(1);
    target.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer }));
    await expect(args.onMoveEvent).toHaveBeenCalledWith(args.events?.[0], "2026-12-10", 10);
  },
};

export const MoveEventInMonth: EventCalendarStory = {
  ...eventCalendarStory,
  args: {
    ...eventCalendarStory.args,
    canMoveEvent: (event) => event.id === "design",
    events: [
      { date: "2026-12-09", hour: 9, id: "design", time: "09:00", title: "Design review" },
      { date: "2026-12-09", id: "holiday", title: "Office holiday" },
    ],
    onMoveEvent: fn(),
  },
  play: async ({ args, canvas }) => {
    const source = canvas.getByText("09:00 Design review");
    const destination = canvas.getByRole("button", { name: "10, December" });
    await expect(source).toHaveAttribute("draggable", "true");
    await expect(canvas.getByText("Office holiday")).not.toHaveAttribute("draggable");

    const dataTransfer = new DataTransfer();
    source.dispatchEvent(new DragEvent("dragstart", { bubbles: true, dataTransfer }));
    destination.dispatchEvent(
      new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer }),
    );
    await expect(args.onMoveEvent).toHaveBeenCalledTimes(1);
    await expect(args.onMoveEvent).toHaveBeenCalledWith(args.events?.[0], "2026-12-10", undefined);
  },
};

export const AllVariants: EventCalendarStory = {
  ...eventCalendarStory,
  render: () => <ScheduleVariants />,
};

const dayCellStates = ["default", "today", "selected", "outside"] as const;

const dayCellStory = {
  args: {
    date: "9",
    events: ["Design review", "Project planning"],
    moreLabel: "+2 more",
    presentation: "full",
    state: "default",
  },
  argTypes: {
    presentation: { control: "inline-radio", options: ["full", "compact"] },
    state: { control: "select", options: dayCellStates },
  },
  render: (args) => <SchedulingDayCell {...args} />,
} satisfies Meta<typeof SchedulingDayCell>;

type DayCellStory = StoryObj<typeof dayCellStory & { component: typeof SchedulingDayCell }>;

export const DayCell: DayCellStory = { ...dayCellStory };

export const DayCellVariants: DayCellStory = {
  ...dayCellStory,
  render: (args) => (
    <div className="grid grid-cols-2 gap-s sm:grid-cols-4">
      {dayCellStates.map((state) => (
        <SchedulingDayCell key={state} {...args} state={state} />
      ))}
      {dayCellStates.map((state) => (
        <SchedulingDayCell
          key={`compact-${state}`}
          {...args}
          count={2}
          presentation="compact"
          state={state}
        />
      ))}
    </div>
  ),
};

export const EventCounts: DayCellStory = {
  ...dayCellStory,
  play: async ({ canvas }) => {
    for (const name of ["9, December", "9, 1 event, December", "9, 4 events, December"]) {
      await expect(canvas.getByRole("button", { name })).toBeVisible();
    }
  },
  render: () => (
    <div className="grid w-80 max-w-full grid-cols-3">
      {[0, 1, 4].map((count) => (
        <SchedulingDayCell
          count={count}
          date="9"
          dateContext="December"
          key={count}
          presentation="compact"
        />
      ))}
    </div>
  ),
};

const dayHeadingStory = {
  args: { date: "9", state: "default", weekday: "Wed" },
  argTypes: {
    state: { control: "inline-radio", options: ["default", "selected"] },
  },
  parameters: { layout: "centered" },
  render: (args) => <SchedulingDayHeading {...args} />,
} satisfies Meta<typeof SchedulingDayHeading>;

type DayHeadingStory = StoryObj<
  typeof dayHeadingStory & { component: typeof SchedulingDayHeading }
>;

export const DayHeading: DayHeadingStory = { ...dayHeadingStory };

export const DayHeadingVariants: DayHeadingStory = {
  ...dayHeadingStory,
  render: (args) => (
    <div className="flex gap-lg">
      <SchedulingDayHeading {...args} state="default" />
      <SchedulingDayHeading {...args} state="selected" />
    </div>
  ),
};

const eventStory = {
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
  render: (args) => <SchedulingEvent {...args} />,
} satisfies Meta<typeof SchedulingEvent>;

type EventStory = StoryObj<typeof eventStory & { component: typeof SchedulingEvent }>;

export const Event: EventStory = { ...eventStory };

export const EventVariants: EventStory = {
  ...eventStory,
  render: (args) => (
    <div className="flex w-[280px] max-w-full flex-col gap-s">
      <SchedulingEvent {...args} presentation="chip" state="default" />
      <SchedulingEvent {...args} presentation="chip" state="focus" />
      <SchedulingEvent {...args} presentation="block" state="default" />
      <SchedulingEvent {...args} presentation="block" state="focus" />
    </div>
  ),
};
