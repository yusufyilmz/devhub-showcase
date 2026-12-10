// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SchedulingDayCell } from "./SchedulingDayCell";

describe("SchedulingDayCell", () => {
  afterEach(cleanup);

  it("shows the first two events and the overflow label", () => {
    render(
      <SchedulingDayCell
        date="9"
        events={["Design review", "Project planning", "Standup"]}
        moreLabel="+1 more"
      />,
    );

    expect(screen.getByText("Design review")).toBeTruthy();
    expect(screen.getByText("Project planning")).toBeTruthy();
    expect(screen.queryByText("Standup")).toBeNull();
    expect(screen.getByText("+1 more")).toBeTruthy();
  });

  it("reports selection and marks the selected state as pressed", () => {
    const onSelect = vi.fn();
    render(<SchedulingDayCell date="9" onSelect={onSelect} state="selected" />);

    const cell = screen.getByRole("button", { name: "9" });
    expect(cell.getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(cell);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
