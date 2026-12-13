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

  it("shows a host-supplied time zone abbreviation only above the wide week", () => {
    const props = { selectedDate: "2026-12-09", timezone: "Europe/Madrid", timezoneLabel: "CET" };
    const { rerender } = render(<EventCalendar {...props} view="week" />);
    expect(screen.getByText("CET")).toBeTruthy();
    expect(screen.getByText("All times in Europe/Madrid")).toBeTruthy();
    rerender(<EventCalendar {...props} layout="compact" view="week" />);
    expect(screen.queryByText("CET")).toBeNull();
    expect(screen.getByRole("heading", { name: "Wednesday, 9 December" })).toBeTruthy();
    rerender(<EventCalendar {...props} layout="compact" view="day" />);
    expect(screen.queryByText("CET")).toBeNull();
    expect(screen.getByRole("heading", { name: "Wednesday, 9 Dec" })).toBeTruthy();
    rerender(<EventCalendar {...props} today={props.selectedDate} />);
    const selected = screen.getByRole("button", { name: /^9, December$/ });
    expect(selected.getAttribute("aria-current")).toBe("date");
    expect(selected.getAttribute("aria-pressed")).toBe("true");
  });

  it("keeps the card elevation when switching between compact and wide layouts", () => {
    const { rerender } = render(<EventCalendar layout="compact" selectedDate="2026-12-09" />);
    const card = () => screen.getByRole("heading", { name: "December 2026" }).closest("section");
    expect(card()?.classList.contains("shadow-md")).toBe(true);
    expect(card()?.classList.contains("p-md")).toBe(true);
    rerender(<EventCalendar layout="wide" selectedDate="2026-12-09" />);
    expect(card()?.classList.contains("shadow-md")).toBe(true);
    expect(card()?.classList.contains("p-lg")).toBe(true);
  });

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
    fireEvent.click(screen.getByRole("radio", { name: "Week" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "10, December" }));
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

  it("previews two entries in compact month when the full day can be opened", () => {
    const onOpenDay = vi.fn();
    render(
      <EventCalendar
        events={[...events, { date: "2026-12-09", id: "notes", title: "Send notes" }]}
        layout="compact"
        onOpenDay={onOpenDay}
        selectedDate="2026-12-09"
      />,
    );

    expect(screen.getByText("3 items")).toBeTruthy();
    expect(screen.getByText("1 more item in the day view")).toBeTruthy();
    expect(screen.queryByText("Send notes")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Open day" }));
    expect(onOpenDay).toHaveBeenCalledWith("2026-12-09");
  });

  it("can hide the compact month agenda and show a caller-provided footer summary", () => {
    render(
      <EventCalendar
        events={events}
        footerSummary="2 scheduled items"
        layout="compact"
        selectedDate="2026-12-09"
        showAgenda={false}
      />,
    );
    expect(screen.queryByRole("checkbox", { name: "Mark Prepare release complete" })).toBeNull();
    expect(screen.getByText("2 scheduled items")).toBeTruthy();
  });

  it("summarizes all selected-day items when the compact agenda is hidden", () => {
    render(
      <EventCalendar
        events={[...events, { date: "2026-12-10", id: "next", title: "Review" }]}
        layout="compact"
        selectedDate="2026-12-09"
        showAgenda={false}
      />,
    );
    expect(screen.getByText("2 items in the day view")).toBeTruthy();
  });

  it("puts overlapping events side by side and later ones back at full width", () => {
    render(
      <EventCalendar
        events={[
          { date: "2026-12-09", endHour: 12, hour: 9, id: "long", title: "Workshop" },
          { date: "2026-12-09", hour: 10, id: "inner", title: "Call" },
          { date: "2026-12-09", hour: 11, id: "next", title: "Review" },
          { date: "2026-12-09", hour: 13, id: "alone", title: "Lunch" },
        ]}
        selectedDate="2026-12-09"
        view="day"
      />,
    );
    const slot = (title: string) => screen.getByText(title).closest("button")?.parentElement?.style;
    // Three hours starting one hour into the ten-hour grid.
    expect(slot("Workshop")?.top).toBe("10%");
    expect(slot("Workshop")?.height).toBe("30%");
    expect(slot("Workshop")?.left).toBe("0%");
    expect(slot("Workshop")?.width).toBe("50%");
    expect(slot("Call")?.left).toBe("50%");
    expect(slot("Review")?.left).toBe("50%");
    expect(slot("Lunch")?.width).toBe("100%");
  });

  it("starts week strip day names with the visible weekday and date", () => {
    render(<EventCalendar layout="compact" selectedDate="2026-12-09" view="week" />);
    expect(screen.getByRole("button", { name: "W 9, Wednesday, 9 December" })).toBeTruthy();
  });
});
