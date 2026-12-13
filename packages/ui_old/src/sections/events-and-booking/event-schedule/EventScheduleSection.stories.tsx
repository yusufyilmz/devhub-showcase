import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import {
  EventScheduleSection,
  type EventScheduleSectionProps,
  type WeeklyEventScheduleSectionProps,
} from "./EventScheduleSection";

const meta = {
  args: {
    days: [
      {
        entries: [
          { id: "doors", location: "Foyer", time: "09:30", title: "Doors and coffee" },
          {
            attribution: "Dr. Selin Ata",
            id: "streets",
            location: "Main hall",
            time: "10:00",
            title: "Streets as shared rooms",
          },
          {
            attribution: "Marco Reyes",
            id: "repair",
            location: "Main hall",
            time: "11:15",
            title: "Repairable by design",
          },
          {
            attribution: "Open Lab",
            id: "bench",
            location: "Room change · Studio B (previously Room 2)",
            time: "13:30",
            title: "Workshop: mapping a bench for an accessible public space",
          },
          {
            attribution: "Panel",
            id: "panel",
            location: "Main hall",
            time: "16:00",
            title: "What we got wrong",
          },
        ],
        id: "day-1",
        label: "Day 1",
      },
      {
        description: "Illustrative fieldwork program",
        entries: [
          { id: "field", location: "Foyer", time: "09:30", title: "Fieldwork briefing" },
          {
            attribution: "Fieldwork group",
            id: "methods",
            location: "Studio B",
            time: "10:00",
            title: "Field methods for public space",
          },
          {
            attribution: "Community roundtable",
            id: "flood",
            location: "Main hall",
            time: "11:30",
            title: "Mapping the street after a flood",
          },
          {
            attribution: "Mapping studio",
            id: "street-map",
            location: "Studio B",
            time: "13:30",
            title: "Workshop: turn a field observation into a street map",
          },
          {
            attribution: "Roundtable",
            id: "closing",
            location: "Main hall",
            time: "15:00",
            title: "Open review and closing conversation",
          },
        ],
        id: "day-2",
        label: "Day 2",
      },
    ],
    daysLabel: "Schedule day",
    emptyLabel: "No sessions are scheduled.",
    title: "Agenda",
  },
  decorators: [
    (Story) => (
      <div style={{ paddingInline: "clamp(20px, 5.55vw, 80px)" }}>
        <Story />
      </div>
    ),
  ],
  id: "ui-old-sections-event-schedule",
  parameters: { layout: "fullscreen", pageCanvas: true },
  render: (args: EventScheduleSectionProps) => <EventScheduleSection {...args} />,
  title: "UI Old/Sections/Events And Booking/Event Schedule/Event Schedule Section",
} satisfies Meta<EventScheduleSectionProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DayOne: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { name: "Doors and coffee" })).toBeVisible();
    await userEvent.tab();
    await userEvent.tab();
    const secondDay = canvas.getByRole("button", { name: "Day 2" });
    await expect(secondDay).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(secondDay).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByRole("heading", { name: "Fieldwork briefing" })).toBeVisible();
  },
};

export const DayTwo: Story = { args: { initialDayId: "day-2" } };

export const WeeklySessions: StoryObj<WeeklyEventScheduleSectionProps> = {
  args: {
    description: "Recurring studio sessions with organizer-supplied availability.",
    emptyLabel: "No sessions are scheduled.",
    labels: { availability: "Availability", day: "Day", session: "Session", time: "Time" },
    layout: "weekly-sessions",
    sessions: [
      {
        availability: "Available",
        day: "Mon",
        id: "fieldwork",
        time: "09:30",
        title: "Fieldwork introduction for new studio members",
      },
      {
        availability: "Few places",
        day: "Tue",
        id: "review",
        time: "11:00",
        title: "Project review",
      },
      { availability: "Waitlist", day: "Wed", id: "shop", time: "14:00", title: "Open workshop" },
      { availability: "Full", day: "Fri", id: "studio", time: "15:30", title: "Studio practice" },
    ],
    title: "Weekly sessions",
  },
  play: async ({ canvas }) => {
    const table = canvas.getByRole("table", { name: "Weekly sessions" });
    const row = canvas.getByRole("row", { name: /Fieldwork introduction/ });
    await expect(row).toHaveTextContent("Mon");
    await expect(row).toHaveTextContent("09:30");
    await expect(row).toHaveTextContent("Available");
    await expect(canvas.getAllByRole("row")).toHaveLength(5);
    const section = canvas.getByRole("region", { name: "Weekly sessions" });
    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(section).containerType !== "inline-size") return;
    try {
      section.style.width = "343px";
      await expect(table.scrollWidth).toBeLessThanOrEqual(table.clientWidth);
    } finally {
      section.style.removeProperty("width");
    }
  },
  render: (args) => <EventScheduleSection {...args} />,
};
