// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { EventCalendar } from "./EventCalendar";

const events = [
  { date: "2026-12-09", endHour: 16, hour: 14, id: "focus", time: "14:00", title: "Focus time" },
  { completed: false, date: "2026-12-09", id: "release", title: "Prepare release" },
];

describe("EventCalendar", () => {
  afterEach(cleanup);

  it("heads each view with its own period", () => {
    const { rerender } = render(<EventCalendar selectedDate="2026-12-09" />);
    expect(screen.getByRole("heading", { name: "December 2026" })).toBeTruthy();
    rerender(<EventCalendar selectedDate="2026-12-09" view="week" />);
    expect(screen.getByRole("heading", { name: "7–13 December 2026" })).toBeTruthy();
    rerender(<EventCalendar selectedDate="2026-12-09" view="day" />);
    expect(screen.getByRole("heading", { name: "Wednesday, 9 December" })).toBeTruthy();
  });

  it("reports view changes, navigation and the picked date", () => {
    const onViewChange = vi.fn();
    const onNavigate = vi.fn();
    const onSelectDate = vi.fn();
    render(
      <EventCalendar
        onNavigate={onNavigate}
        onSelectDate={onSelectDate}
        onViewChange={onViewChange}
        selectedDate="2026-12-09"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Week" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "10 December" }));
    expect(onViewChange).toHaveBeenCalledWith("week");
    expect(onNavigate).toHaveBeenCalledWith("next");
    expect(onSelectDate).toHaveBeenCalledWith("2026-12-10");
  });

  it("shows a long event with its range, and untimed ones under Anytime", () => {
    render(<EventCalendar events={events} selectedDate="2026-12-09" view="day" />);
    expect(screen.getByText("14:00–16:00")).toBeTruthy();
    expect(screen.getByText("Anytime")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Prepare release" })).toBeTruthy();
  });

  it("lists the selected day under a compact month and completes its tasks", () => {
    const onToggleEvent = vi.fn();
    render(
      <EventCalendar
        events={events}
        layout="compact"
        onToggleEvent={onToggleEvent}
        selectedDate="2026-12-09"
      />,
    );
    expect(screen.getByText("2 items")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Mark Prepare release complete" }));
    expect(onToggleEvent).toHaveBeenCalledWith(events[1], true);
  });
});
