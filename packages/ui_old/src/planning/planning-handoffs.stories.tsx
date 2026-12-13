import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { TimeWindow } from "./availability/Availability";
import { BoardColumn } from "./board/Board";
import { DayCell } from "./day-cell";
import { Agenda, type AgendaProps } from "./schedule/Schedule";

const meta = { title: "UI Old/Planning/Planning Handoffs" } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const entries: AgendaProps["entries"] = [
  { id: "design", state: "pending", time: "09:00", title: "Design review" },
  { id: "client", state: "completed", time: "11:00", title: "Client call" },
  { id: "lunch", state: "read-only", time: "12:30", title: "Lunch" },
  { id: "focus", state: "busy", time: "14:00", title: "Focus time" },
  { id: "walk", state: "skipped", time: "16:00", title: "Park walk" },
];

export const PopulatedAgenda: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("button", { name: "New event" })).toHaveLength(2);
    await expect(canvas.getAllByRole("button", { name: "View calendar" })).toHaveLength(2);
  },
  render: () => (
    <div className="grid gap-md">
      <Agenda
        className="w-[600px] max-w-full"
        date="Wednesday, 9 December"
        entries={entries}
        onNewEvent={fn()}
        onViewCalendar={fn()}
      />
      <Agenda
        className="w-[375px] max-w-full"
        date="Wednesday, 9 December"
        entries={entries}
        layout="compact"
        onNewEvent={fn()}
        onViewCalendar={fn()}
      />
    </div>
  ),
};

const addCard = fn();
export const BoardStates: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByText("No cards yet")).toHaveLength(2);
    await expect(canvas.getAllByText("Loading cards…")).toHaveLength(2);
    await expect(canvas.getAllByRole("button", { name: "Add card" })).toHaveLength(2);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(addCard).toHaveBeenCalled();
  },
  render: () => (
    <div className="flex flex-wrap gap-md">
      <BoardColumn onAddCard={addCard} title="Empty queue" />
      <BoardColumn loading onAddCard={addCard} title="Loading queue" />
      <BoardColumn className="w-[343px]" onAddCard={addCard} title="Compact empty" />
      <BoardColumn className="w-[343px]" loading onAddCard={addCard} title="Compact loading" />
    </div>
  ),
};

const events = [
  { id: "first", title: "Design review" },
  { id: "second", title: "Focus time" },
  { id: "third", title: "Project check-in" },
];
export const CalendarCells: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("+1 more")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "December 9, compact view" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
  render: () => (
    <div className="grid gap-sm">
      {(["full", "compact"] as const).map((presentation) => (
        <div className="grid grid-cols-4" key={presentation}>
          {(["default", "today", "selected", "outside"] as const).map((state, index) => (
            <DayCell
              aria-label={`December ${index + 7}, ${presentation} view`}
              date={index + 7}
              events={state === "selected" ? events : []}
              key={state}
              presentation={presentation}
              state={state}
            />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const AvailabilityWindow: Story = {
  play: async ({ canvas }) => {
    const invalid = within(canvas.getByRole("region", { name: "Invalid hours" }));
    await expect(invalid.getByLabelText("End time")).toHaveAccessibleDescription(
      "End time must be after start time.",
    );
    await expect(invalid.getByRole("button", { name: "Remove" })).toBeVisible();
  },
  render: function AvailabilityFixture() {
    const [valid, setValid] = useState({ end: "17:00", start: "09:00" });
    const [invalid, setInvalid] = useState({ end: "08:00", start: "09:00" });
    return (
      <div className="grid gap-sm">
        <section aria-label="Valid hours">
          <TimeWindow onChange={setValid} onRemove={fn()} value={valid} />
        </section>
        <section aria-label="Invalid hours">
          <TimeWindow onChange={setInvalid} onRemove={fn()} value={invalid} />
        </section>
      </div>
    );
  },
};
