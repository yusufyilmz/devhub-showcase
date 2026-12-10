// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DailySchedule } from "./DailySchedule";

describe("DailySchedule", () => {
  afterEach(cleanup);

  it("renders the activities and calls onAddActivity from the add action", () => {
    const onAddActivity = vi.fn();
    render(
      <DailySchedule
        activities={[{ id: "a", time: "13:00", title: "Lunch" }]}
        date="Tuesday, 8 December"
        onAddActivity={onAddActivity}
        title="Daily schedule"
      />,
    );
    expect(screen.getByText("Lunch")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add task" }));
    expect(onAddActivity).toHaveBeenCalledTimes(1);
  });

  it("shows the empty label when there are no activities", () => {
    render(<DailySchedule activities={[]} title="Daily schedule" />);
    expect(screen.getByRole("heading", { name: "Nothing scheduled" })).toBeTruthy();
  });
});
