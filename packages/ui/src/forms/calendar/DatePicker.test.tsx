// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Calendar, DatePicker } from "./index";

function dayButton(date: Date) {
  const button = document.querySelector<HTMLButtonElement>(
    `button[data-day="${date.toLocaleDateString()}"]`,
  );
  if (!button) {
    throw new Error(`No day button for ${date.toDateString()}`);
  }
  return button;
}

describe("Calendar", () => {
  afterEach(cleanup);

  it("exposes the standalone date picker and keeps the original Calendar API", () => {
    const { rerender } = render(<DatePicker defaultMonth={new Date(2026, 11, 1)} mode="single" />);
    expect(dayButton(new Date(2026, 11, 5))).toBeTruthy();
    rerender(<Calendar presentation="schedule" selectedDate="2026-12-09" />);
    expect(screen.getByRole("heading", { name: "December 2026" })).toBeTruthy();
  });

  it("uses the picker elevation by default and lets a host supply its own shadow", () => {
    const { rerender } = render(<Calendar mode="single" />);
    const surface = () => screen.getByRole("grid").closest('[data-slot="calendar"]');
    expect(surface()?.classList.contains("shadow-lg")).toBe(true);
    rerender(<Calendar className="shadow-none" mode="single" />);
    expect(surface()?.classList.contains("shadow-lg")).toBe(false);
    expect(surface()?.classList.contains("shadow-none")).toBe(true);
  });

  it("shows the month of the default date as a grid of days", () => {
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} mode="single" />);
    expect(screen.getByRole("grid")).toBeTruthy();
    expect(screen.getByText("December 2026")).toBeTruthy();
  });

  it("keeps month and year controls aligned and updates the grid from both dropdowns", () => {
    render(
      <Calendar
        animate={false}
        captionLayout="dropdown"
        defaultMonth={new Date(2026, 11, 1)}
        endMonth={new Date(2028, 11, 1)}
        mode="single"
        startMonth={new Date(2024, 0, 1)}
      />,
    );

    const month = screen.getByRole("combobox", { name: /month/i });
    const year = screen.getByRole("combobox", { name: /year/i });
    for (const control of [month, year]) {
      expect(control.nextElementSibling?.classList.contains("inline-flex")).toBe(true);
      expect(control.classList.contains("size-full")).toBe(true);
    }
    fireEvent.change(month, { target: { value: "1" } });
    fireEvent.change(screen.getByRole("combobox", { name: /year/i }), {
      target: { value: "2028" },
    });
    expect(dayButton(new Date(2028, 1, 29))).toBeTruthy();
  });

  it("renders the weekly agenda and reports date, event and task actions", () => {
    const onOpenEvent = vi.fn();
    const onToggleEvent = vi.fn();
    const onSelectDate = vi.fn();
    const task = { completed: false, date: "2026-12-09", id: "release", title: "Prepare release" };
    const meeting = { date: "2026-12-09", hour: 9, id: "design", title: "Design review" };
    render(
      <Calendar
        events={[meeting, task, { ...meeting, date: "2026-12-12", id: "later" }]}
        layout="compact"
        onOpenEvent={onOpenEvent}
        onSelectDate={onSelectDate}
        onToggleEvent={onToggleEvent}
        presentation="schedule"
        selectedDate="2026-12-09"
        timezone="Europe/Madrid"
        view="week"
      />,
    );

    expect(screen.getByRole("heading", { name: "7–13 December" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Wednesday, 9 December" })).toBeTruthy();
    expect(screen.getByText("2 items")).toBeTruthy();
    expect(screen.getByText("09:00")).toBeTruthy();
    expect(screen.getByText("Anytime")).toBeTruthy();
    expect(screen.getByText("All times in Europe/Madrid")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Open.*Design review/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /Prepare release/i }));
    fireEvent.click(screen.getByRole("button", { name: /Thursday, 10 December/ }));
    expect(onOpenEvent).toHaveBeenCalledWith(meeting);
    expect(onToggleEvent).toHaveBeenCalledWith(task, true);
    expect(onSelectDate).toHaveBeenCalledWith("2026-12-10");
  });

  it("selects a day and reports it", () => {
    const onSelect = vi.fn();
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} mode="single" onSelect={onSelect} />);
    fireEvent.click(dayButton(new Date(2026, 11, 5)));
    expect(onSelect).toHaveBeenCalledTimes(1);
    const selected = onSelect.mock.calls[0]?.[0] as Date;
    expect(selected.getDate()).toBe(5);
    expect(selected.getMonth()).toBe(11);
  });

  it("moves to the next month with the navigation button", () => {
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} mode="single" />);
    fireEvent.click(screen.getByRole("button", { name: /next month/i }));
    expect(screen.getByText("January 2027")).toBeTruthy();
  });

  it("crossfades month navigation and removes the outgoing month after the transition", () => {
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} mode="single" />);
    const next = screen.getByRole("button", { name: /next month/i });
    next.focus();
    fireEvent.click(next);

    const previousCaption = screen.getByText("December 2026");
    expect(previousCaption.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.getByText("January 2027").closest(".calendar-month-enter")).not.toBeNull();
    expect(document.activeElement).toBe(next);

    const previousCaptionAnimation = previousCaption.closest(".calendar-month-exit");
    if (!previousCaptionAnimation) throw new Error("Expected the outgoing caption to animate");
    fireEvent.animationEnd(previousCaptionAnimation);
    expect(screen.queryByText("December 2026")).toBeNull();
  });

  it("marks the selected day as selected", () => {
    render(
      <Calendar
        defaultMonth={new Date(2026, 11, 1)}
        mode="single"
        selected={new Date(2026, 11, 5)}
      />,
    );
    const day = dayButton(new Date(2026, 11, 5));
    expect(day.getAttribute("data-selected-single")).toBe("true");
  });

  it("starts each day's spoken name with the visible day number", () => {
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} mode="single" />);
    expect(dayButton(new Date(2026, 11, 8)).getAttribute("aria-label")).toBe(
      "8, Tuesday, December 8th, 2026",
    );
  });

  it("keeps a consumer's own day label", () => {
    render(
      <Calendar
        defaultMonth={new Date(2026, 11, 1)}
        labels={{ labelDayButton: (date) => `${date.getDate()}, booked` }}
        mode="single"
      />,
    );
    expect(dayButton(new Date(2026, 11, 8)).getAttribute("aria-label")).toBe("8, booked");
  });
});
