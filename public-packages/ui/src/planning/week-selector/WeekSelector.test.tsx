// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { WeekSelector } from "./WeekSelector";

const days = [
  { date: "7", plan: "Done", weekday: "Mon" },
  { date: "8", plan: "Leg day", weekday: "Tue" },
  { date: "9", plan: "Upper body", weekday: "Wed" },
];

describe("WeekSelector", () => {
  afterEach(cleanup);

  it("announces the updated summary while keeping keyboard focus on the selected day", () => {
    const props = { days, eyebrow: "Training week", size: "compact" } as const;
    const view = render(<WeekSelector {...props} selectedIndex={1} title="Tuesday" />);
    const next = screen.getByRole("button", { name: "Wed 9, Upper body" });
    next.focus();
    view.rerender(
      <WeekSelector {...props} description="Upper body" selectedIndex={2} title="Wednesday" />,
    );
    expect(document.activeElement).toBe(next);
    expect(next.getAttribute("aria-pressed")).toBe("true");
    const summary = screen
      .getByRole("heading", { name: "Wednesday" })
      .closest('[aria-live="polite"]');
    expect(summary?.textContent).toContain("Upper body");
  });

  it("shows the selected day heading and marks only the selected day as pressed", () => {
    render(
      <WeekSelector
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
      <WeekSelector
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
