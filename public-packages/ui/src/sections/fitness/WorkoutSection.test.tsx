// @vitest-environment jsdom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { WorkoutSection } from "./WorkoutSection";

const base = { access: "edit", emptyLabel: "No sets yet", title: "Strength" } as const;
const overview = {
  ...base,
  exercises: [
    { completed: "indeterminate", id: "row", sets: "3 sets", title: "Row" },
    { completed: true, id: "press", sets: "2 sets", status: "Done", title: "Press" },
  ],
  layout: "exercise-plan",
  startLabel: "Start",
} as const;
const logger = {
  ...base,
  exercise: "Row",
  history: {
    sets: [{ detail: "8 × 12 kg", id: "one", label: "Set 1", state: "Done" }],
    title: "History",
  },
  inputs: { load: "12.5", loadLabel: "Load (kg)", reps: "8", repsLabel: "Reps" },
  layout: "set-logger",
  phase: "working-set",
  setLabel: "Set 2",
  status: "Working set",
} as const;

describe("WorkoutSection", () => {
  afterEach(cleanup);
  it("announces the workout state and keeps host progress as text", () => {
    const { getByRole, getByText, queryByRole, rerender } = render(
      <WorkoutSection {...overview} progress="One exercise remaining" status="In progress" />,
    );
    expect(getByRole("status").textContent).toBe("In progress");
    expect(getByText("One exercise remaining")).toBeTruthy();
    expect(queryByRole("progressbar")).toBeNull();
    rerender(<WorkoutSection {...logger} />);
    expect(getByRole("status").textContent).toBe("Working set");
    expect(queryByRole("progressbar")).toBeNull();
  });
  it("maps mixed to unchecked, requests updates by id and waits for the host", () => {
    const change = vi.fn();
    const { getByRole, getByText } = render(
      <WorkoutSection {...overview} onToggleExercise={change} />,
    );
    const row = getByRole("checkbox", { name: "Row" });
    fireEvent.click(row);
    fireEvent.click(getByRole("checkbox", { name: "Press" }));
    expect(change.mock.calls).toEqual([
      ["row", true],
      ["press", false],
    ]);
    expect(row.getAttribute("aria-checked")).toBe("false");
    expect(getByText("Done")).toBeTruthy();
  });
  it("shows a private empty state without controls and suppresses denied data", () => {
    const { getByText, queryByRole, rerender, container } = render(
      <WorkoutSection {...overview} exercises={[]} />,
    );
    expect(getByText(base.emptyLabel)).toBeTruthy();
    expect(queryByRole("button")).toBeNull();
    rerender(<WorkoutSection {...overview} access="none" />);
    expect(container.textContent).toBe("");
  });
  it.each(["working-set", "last-set"] as const)(
    "accepts reps and load in %s, leaving storage to the host",
    (phase) => {
      const onChange = vi.fn();
      const invoke = vi.fn();
      const { getByLabelText, getByRole, getByText } = render(
        <WorkoutSection
          {...logger}
          action={{ invoke, label: "Record" }}
          inputs={{ ...logger.inputs, onChange }}
          phase={phase}
        />,
      );
      fireEvent.change(getByLabelText("Reps"), { target: { value: "11" } });
      fireEvent.change(getByLabelText("Load (kg)"), { target: { value: "12.75" } });
      expect(onChange.mock.calls).toEqual([[{ reps: "11" }], [{ load: "12.75" }]]);
      fireEvent.click(getByRole("button", { name: "Record" }));
      expect(invoke).toHaveBeenCalledOnce();
      expect(getByText("8 × 12 kg")).toBeTruthy();
    },
  );
  it.each([{ access: "read" as const }, { pending: true }, { inputs: logger.inputs }])(
    "blocks edits and submission when unavailable %j",
    (overrides) => {
      const invoke = vi.fn();
      const { getByRole, getByLabelText } = render(
        <WorkoutSection
          {...logger}
          action={{ invoke, label: "Record" }}
          inputs={{ ...logger.inputs, onChange: vi.fn() }}
          {...overrides}
        />,
      );
      expect(getByLabelText("Reps").matches(":disabled")).toBe(true);
      fireEvent.click(getByRole("button", { name: "Record" }));
      expect(invoke).not.toHaveBeenCalled();
    },
  );
  it("lets a host reject a measurement while the user corrects it", () => {
    const invoke = vi.fn();
    const { getByRole, getByLabelText } = render(
      <WorkoutSection
        {...logger}
        action={{ disabled: true, invoke, label: "Record" }}
        inputs={{ ...logger.inputs, onChange: vi.fn(), reps: "201" }}
      />,
    );
    expect(getByLabelText("Reps").matches(":disabled")).toBe(false);
    fireEvent.click(getByRole("button", { name: "Record" }));
    expect(invoke).not.toHaveBeenCalled();
  });
  it.each([{ reps: "" }, { load: "-1" }, { reps: "1.2" }])(
    "does not submit invalid measurements %j",
    (update) => {
      const invoke = vi.fn();
      const { getByRole } = render(
        <WorkoutSection
          {...logger}
          action={{ invoke, label: "Record" }}
          inputs={{ ...logger.inputs, onChange: vi.fn(), ...update }}
        />,
      );
      fireEvent.click(getByRole("button", { name: "Record" }));
      expect(invoke).not.toHaveBeenCalled();
    },
  );
  it("shows the host's rest time, then a read-only logged result with context", () => {
    const { getByRole, queryByRole, rerender, getByText } = render(
      <WorkoutSection {...logger} phase="rest" restRemaining="01:03" />,
    );
    expect(getByRole("timer").textContent).toBe("01:03");
    expect(queryByRole("spinbutton")).toBeNull();
    rerender(<WorkoutSection {...logger} phase="rest" restRemaining="00:59" />);
    expect(getByRole("timer").textContent).toBe("00:59");
    rerender(<WorkoutSection {...logger} caption="9 reps" context="Today" phase="logged" />);
    expect(getByText("Today")).toBeTruthy();
    expect(getByText("9 reps")).toBeTruthy();
    expect(queryByRole("spinbutton")).toBeNull();
    expect(queryByRole("timer")).toBeNull();
  });
});
