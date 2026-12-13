import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { WeeklyCalendar, type WeeklyCalendarProps } from "./WeeklyCalendar";

const openEvent = fn();
const events = [
  {
    date: "2026-12-09",
    description: "Project Atlas · Studio",
    hour: 9,
    id: "design",
    time: "09:00",
    title: "Design review",
  },
  {
    date: "2026-12-09",
    description: "Next sprint · Studio",
    hour: 11,
    id: "planning",
    time: "11:00",
    title: "Project planning",
  },
  {
    date: "2026-12-09",
    description: "Product explorations",
    hour: 14,
    id: "focus",
    time: "14:00",
    title: "Focus time",
  },
  {
    completed: false,
    date: "2026-12-09",
    description: "Release checklist",
    id: "release",
    title: "Prepare release",
  },
];
const meta = {
  args: {
    calendar: { events, onAddEvent: fn(), selectedDate: "2026-12-09", timezone: "Europe/Madrid" },
    description: "View your connected calendar and scheduled events.",
    eyebrow: "Private · owner only",
    title: "Weekly calendar",
  },
  component: WeeklyCalendar,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-tasks-productivity-calendar-weekly-calendar",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1021-4246",
    },
    layout: "fullscreen",
    pageCanvas: true,
  },
  title: "UI Old/Sections/Tasks And Productivity/Calendar/Weekly Calendar",
} satisfies Meta<typeof WeeklyCalendar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Desktop: Story = {};
function CompactCalendar(args: WeeklyCalendarProps) {
  const [selectedDate, setSelectedDate] = useState(args.calendar.selectedDate);
  const [completed, setCompleted] = useState(false);
  return (
    <div className="mx-auto max-w-[375px]">
      <WeeklyCalendar
        {...args}
        calendar={{
          ...args.calendar,
          events: events.map((event) => (event.id === "release" ? { ...event, completed } : event)),
          layout: "compact",
          onOpenEvent: openEvent,
          onSelectDate: setSelectedDate,
          onToggleEvent: (_event, next) => setCompleted(next),
          selectedDate,
        }}
      />
    </div>
  );
}
export const Compact: Story = {
  render: (args) => <CompactCalendar {...args} />,
};

export const CompactInteraction: Story = {
  ...Compact,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("7–13 December")).toBeVisible();
    await expect(canvas.getByText("4 items")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open Design review" }));
    await expect(openEvent).toHaveBeenCalledWith(events[0]);
    const checkbox = canvas.getByRole("checkbox", { name: "Complete Prepare release" });
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Thu 10" }));
    await expect(canvas.getByText("0 items")).toBeVisible();
  },
};
