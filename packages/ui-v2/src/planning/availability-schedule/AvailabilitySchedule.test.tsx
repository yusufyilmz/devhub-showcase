// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AvailabilitySchedule } from "./AvailabilitySchedule";

const days = [
  {
    day: "Monday",
    enabled: true,
    windows: [{ endTime: "17:00", id: "m1", startTime: "09:00" }],
  },
  { day: "Tuesday", enabled: false, windows: [] },
];

describe("AvailabilitySchedule", () => {
  afterEach(cleanup);

  it("reports a save and renders each day row", () => {
    const onSave = vi.fn();
    render(
      <AvailabilitySchedule
        days={days}
        onSave={onSave}
        timezone="Europe/Madrid"
        title="Weekly availability"
      />,
    );
    expect(screen.getByRole("heading", { name: "Weekly availability" })).toBeTruthy();
    expect(screen.getByText("Europe/Madrid")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Save availability" }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it("reports edits to a window's times", () => {
    const onWindowChange = vi.fn();
    render(
      <AvailabilitySchedule
        days={days}
        onWindowChange={onWindowChange}
        title="Weekly availability"
      />,
    );
    fireEvent.change(screen.getByLabelText("Start time"), { target: { value: "08:30" } });
    expect(onWindowChange).toHaveBeenCalledWith(0, "m1", { endTime: "17:00", startTime: "08:30" });
  });

  it("passes the day index back when a day is switched", () => {
    const onDayEnabledChange = vi.fn();
    render(
      <AvailabilitySchedule
        days={days}
        onDayEnabledChange={onDayEnabledChange}
        title="Weekly availability"
      />,
    );
    const toggles = screen.getAllByRole("switch");
    fireEvent.click(toggles[1] as HTMLElement);
    expect(onDayEnabledChange).toHaveBeenCalledWith(1, true);
  });
});
