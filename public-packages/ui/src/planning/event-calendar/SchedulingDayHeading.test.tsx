// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { SchedulingDayHeading } from "./SchedulingDayHeading";

describe("SchedulingDayHeading", () => {
  afterEach(cleanup);

  it("shows the weekday and date and exposes the selected state", () => {
    render(<SchedulingDayHeading date="9" state="selected" weekday="Wed" />);

    expect(screen.getByText("Wed")).toBeTruthy();
    expect(screen.getByText("9")).toBeTruthy();
    expect(
      screen
        .getByText("9")
        .closest("[data-slot='scheduling-day-heading']")
        ?.getAttribute("data-state"),
    ).toBe("selected");
  });
});
