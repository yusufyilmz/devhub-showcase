// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Calendar } from "./Calendar";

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

  it("shows the month of the default date as a grid of days", () => {
    render(<Calendar defaultMonth={new Date(2026, 11, 1)} mode="single" />);
    expect(screen.getByRole("grid")).toBeTruthy();
    expect(screen.getByText("December 2026")).toBeTruthy();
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
