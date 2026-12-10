// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { TrainingWeekSelector } from "./TrainingWeekSelector";

const days = [
  { date: "7", plan: "Done", weekday: "Mon" },
  { date: "8", plan: "Leg day", weekday: "Tue" },
  { date: "9", plan: "Upper body", weekday: "Wed" },
];

describe("TrainingWeekSelector", () => {
  afterEach(cleanup);

  it("shows the selected day heading and marks only the selected day as pressed", () => {
    render(
      <TrainingWeekSelector
        days={days}
        description="Leg day"
        eyebrow="Training week"
        selectedIndex={1}
        title="Tuesday, 8 December"
      />,
    );
    expect(screen.getByRole("heading", { name: "Tuesday, 8 December" })).toBeTruthy();
    const pressed = screen
      .getAllByRole("button")
      .filter((b) => b.getAttribute("aria-pressed") === "true");
    expect(pressed).toHaveLength(1);
    expect(pressed[0]?.textContent).toContain("Leg day");
  });

  it("reports the index of the day the user picks", () => {
    const onSelect = vi.fn();
    render(
      <TrainingWeekSelector
        days={days}
        eyebrow="Training week"
        onSelect={onSelect}
        selectedIndex={1}
        title="Tuesday, 8 December"
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Wed 9, Upper body/ }));
    expect(onSelect).toHaveBeenCalledWith(2);
  });
});
