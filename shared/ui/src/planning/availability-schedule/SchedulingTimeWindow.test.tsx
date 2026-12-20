// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SchedulingTimeWindow } from "./SchedulingTimeWindow";

describe("SchedulingTimeWindow", () => {
  afterEach(cleanup);

  it("reports edits to each time field", () => {
    const onStartTimeChange = vi.fn();
    const onEndTimeChange = vi.fn();
    render(
      <SchedulingTimeWindow
        endTime="17:00"
        onEndTimeChange={onEndTimeChange}
        onStartTimeChange={onStartTimeChange}
        startTime="09:00"
      />,
    );

    fireEvent.change(screen.getByLabelText("Start time"), { target: { value: "08:30" } });
    fireEvent.change(screen.getByLabelText("End time"), { target: { value: "18:00" } });

    expect(onStartTimeChange).toHaveBeenCalledWith("08:30");
    expect(onEndTimeChange).toHaveBeenCalledWith("18:00");
  });

  it("shows the validation message only in the invalid state", () => {
    const { rerender } = render(
      <SchedulingTimeWindow
        endTime="08:00"
        startTime="09:00"
        validationMessage="End time must be after start time."
      />,
    );
    expect(screen.queryByRole("alert")).toBeNull();

    rerender(
      <SchedulingTimeWindow
        endTime="08:00"
        startTime="09:00"
        state="invalid"
        validationMessage="End time must be after start time."
      />,
    );
    expect(screen.getByRole("alert").textContent).toBe("End time must be after start time.");
  });

  it("lets the time fields and remove action wrap", () => {
    render(<SchedulingTimeWindow endTime="17:00" startTime="09:00" />);
    expect(screen.getByLabelText("Start time").closest(".flex-wrap")).toBeTruthy();
  });

  it("associates an end-time error with the field that needs correction", () => {
    render(
      <SchedulingTimeWindow
        endTime="08:00"
        invalidField="end"
        startTime="09:00"
        state="invalid"
        validationMessage="End time must be after start time."
      />,
    );
    const end = screen.getByLabelText("End time");
    expect(end.getAttribute("aria-describedby")).toBe(screen.getByRole("alert").id);
    expect(end.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByLabelText("Start time").getAttribute("aria-invalid")).toBeNull();
  });
});
