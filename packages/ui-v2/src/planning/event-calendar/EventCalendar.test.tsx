// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { EventCalendar } from "./EventCalendar";

const days = [
  { date: "7", events: [], weekday: "Mon" },
  { date: "8", events: ["Design review"], weekday: "Tue" },
];

describe("EventCalendar", () => {
  afterEach(cleanup);

  it("reports the view the user switches to", () => {
    const onViewChange = vi.fn();
    render(
      <EventCalendar days={days} onViewChange={onViewChange} title="December 2026" view="month" />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Week" }));
    expect(onViewChange).toHaveBeenCalledWith("week");
  });

  it("reports the index of a picked day and shows its events", () => {
    const onSelectDay = vi.fn();
    render(
      <EventCalendar days={days} onSelectDay={onSelectDay} title="December 2026" view="month" />,
    );
    expect(screen.getByText("Design review")).toBeTruthy();
    fireEvent.click(screen.getByText("Design review"));
    expect(onSelectDay).toHaveBeenCalledWith(1);
  });
});
