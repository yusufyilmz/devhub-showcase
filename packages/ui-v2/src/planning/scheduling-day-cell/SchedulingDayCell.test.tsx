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

  it.each([
    [[], "9, December"],
    [["Standup"], "9, Standup, 1 event, December"],
    [
      ["Design review", "Planning", "Standup"],
      "9, Design review, Planning, +1 more, 3 events, December",
    ],
  ])("names a day with its visible text first (%j)", (events, name) => {
    render(<SchedulingDayCell date="9" dateContext="December" events={events} />);
    expect(screen.getByRole("button", { name })).toBeTruthy();
  });

  it.each([
    [0, "9"],
    [1, "9, 1 event"],
    [4, "9, 4 events"],
  ])("words a compact count of %i", (count, name) => {
    render(<SchedulingDayCell count={count} date="9" presentation="compact" />);
    expect(screen.getByRole("button", { name })).toBeTruthy();
  });

  it("keeps a consumer's own accessible name", () => {
    render(<SchedulingDayCell aria-label="9, launch day" date="9" />);
    expect(screen.getByRole("button", { name: "9, launch day" })).toBeTruthy();
  });

  it("separates the visible pieces as words", () => {
    render(<SchedulingDayCell count={1} date="9" presentation="compact" />);
    expect(screen.getByRole("button").textContent).toBe("9 1");
  });
});
