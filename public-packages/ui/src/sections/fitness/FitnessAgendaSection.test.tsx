// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FitnessAgendaSection } from "./FitnessAgendaSection";

const props = {
  access: "edit",
  activities: [
    { completed: true, id: "a", time: "08:00", title: "Breakfast" },
    { completed: "indeterminate", id: "b", time: "18:00", title: "Strength" },
  ],
  completedLabel: "Done",
  emptyLabel: "No plans",
  markCompleteLabel: "Mark complete",
  title: "Today",
  workoutLabel: "Workout",
} as const;
describe("FitnessAgendaSection", () => {
  afterEach(cleanup);
  it("distinguishes opening a row from completing or reopening one", () => {
    const onOpen = vi.fn();
    const onToggleComplete = vi.fn();
    const { getByRole, getByText } = render(
      <FitnessAgendaSection {...props} onOpen={onOpen} onToggleComplete={onToggleComplete} />,
    );
    fireEvent.click(getByRole("checkbox", { name: "Breakfast" }));
    fireEvent.click(getByRole("checkbox", { name: "Strength" }));
    expect(onToggleComplete.mock.calls).toEqual([
      ["a", false],
      ["b", true],
    ]);
    expect(onOpen).not.toHaveBeenCalled();
    fireEvent.click(getByRole("button", { name: "Strength" }));
    expect(onOpen).toHaveBeenCalledWith("b");
    expect(getByText("Done")).toBeTruthy();
  });
  it("promotes a single workout, preserving all rows on a stale selection", () => {
    const { getAllByText, rerender, getByRole, queryByText } = render(
      <FitnessAgendaSection {...props} focusedActivityId="b" layout="workout-focus" />,
    );
    expect(getAllByText("Strength")).toHaveLength(1);
    expect(getByRole("checkbox", { name: "Mark complete" }).matches(":disabled")).toBe(true);
    rerender(<FitnessAgendaSection {...props} focusedActivityId="gone" layout="workout-focus" />);
    expect(queryByText("Workout")).toBeNull();
    expect(getAllByText("Strength")).toHaveLength(1);
  });
  it("blocks writes while pending or read-only and shows no private data when denied", () => {
    const onToggleComplete = vi.fn();
    const { getByText, getByRole, rerender, container } = render(
      <FitnessAgendaSection {...props} activities={[]} />,
    );
    expect(getByText("No plans")).toBeTruthy();
    for (const state of [{ pending: true }, { access: "read" as const }]) {
      rerender(<FitnessAgendaSection {...props} {...state} onToggleComplete={onToggleComplete} />);
      fireEvent.click(getByRole("checkbox", { name: "Breakfast" }));
    }
    expect(onToggleComplete).not.toHaveBeenCalled();
    rerender(<FitnessAgendaSection {...props} access="none" />);
    expect(container.textContent).toBe("");
  });
});
