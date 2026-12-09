import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { EventScheduleSection } from "./EventScheduleSection";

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
  component: EventScheduleSection,
  decorators: [
    (Story) => (
      <div style={{ paddingInline: "clamp(20px, 5.55vw, 80px)" }}>
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Sections/Event Schedule",
} satisfies Meta<typeof EventScheduleSection>;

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
