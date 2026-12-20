// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LocaleProvider } from "@internal/config/i18n/react";
import type { Activity } from "@internal/lib/services/fitness";

import { FitnessDay } from "./FitnessDay";

const workout: Activity = {
  completed: false,
  id: "workout",
  items: [],
  kind: "workout",
  sets: [
    { done: true, exercise: "Squat", id: "s1", kg: 10, reps: 9, target: 8 },
    { done: false, exercise: "Squat", id: "s2", kg: null, reps: null, target: 8 },
  ],
  time: "08:00",
  title: "Morning squats",
};
const meal: Activity = {
  completed: false,
  id: "meal",
  items: [{ checked: false, id: "ingredient", title: "Spinach" }],
  kind: "meal",
  sets: [],
  time: "",
  title: "Lunch",
};
function arrange() {
  return {
    activities: [workout, meal],
    onSelect: vi.fn(),
    pending: false,
    save: vi.fn().mockResolvedValue(true),
    selectedId: null,
  };
}
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe("Fitness day", () => {
  afterEach(cleanup);
  it("opens an unfinished workout instead of allowing an unlogged completion", () => {
    const props = arrange();
    render(<FitnessDay {...props} />);
    expect(screen.getByText("Unscheduled")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: workout.title }));
    expect(props.onSelect).toHaveBeenCalledWith(workout.id);
    expect(props.save).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("checkbox", { name: meal.title }));
    expect(props.save).toHaveBeenCalledExactlyOnceWith({
      action: "complete",
      done: true,
      id: meal.id,
    });
  });
  it("saves the next set with valid values and allows undo after completion", () => {
    const props = arrange();
    const { rerender } = render(<FitnessDay {...props} selectedId={workout.id} />);
    expect(screen.getByRole("heading", { name: "Set 2 of 2" })).toBeTruthy();
    change("Reps", "201");
    expect((screen.getByRole("button", { name: "Log set" }) as HTMLButtonElement).disabled).toBe(
      true,
    );
    change("Reps", "7");
    change("Weight (kg)", "12.5");
    click("Log set");
    expect(props.save).toHaveBeenCalledExactlyOnceWith({
      action: "log",
      id: "s2",
      kg: 12.5,
      reps: 7,
    });
    rerender(
      <FitnessDay
        {...props}
        activities={[
          {
            ...workout,
            completed: true,
            sets: workout.sets.map((set) => ({ ...set, done: true })),
          },
        ]}
        selectedId={workout.id}
      />,
    );
    expect(screen.queryByRole("button", { name: "Log set" })).toBeNull();
    click("Undo");
    expect(props.save).toHaveBeenLastCalledWith({
      action: "complete",
      done: false,
      id: workout.id,
    });
  });
  it("keeps item and meal completion separate and returns to the schedule", () => {
    const props = arrange();
    render(<FitnessDay {...props} selectedId={meal.id} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Spinach" }));
    expect(props.save).toHaveBeenCalledWith({ action: "complete", done: true, id: "ingredient" });
    click("Mark as eaten");
    expect(props.save).toHaveBeenLastCalledWith({ action: "complete", done: true, id: meal.id });
    click("Back to schedule");
    expect(props.onSelect).toHaveBeenCalledWith(null);
  });
  it("keeps a failed draft, then clears it only when the server confirms the save", async () => {
    const props = arrange();
    props.save.mockResolvedValueOnce(false);
    render(<FitnessDay {...props} activities={[]} />);
    click("Add workout");
    change("Workout name", "   Walking lunges  ");
    change("Time", "16:00");
    change("Sets", "2");
    change("Reps per set", "12");
    click("Save");
    expect(props.save).toHaveBeenCalledWith({
      action: "workout",
      reps: 12,
      sets: 2,
      time: "16:00",
      title: "Walking lunges",
    });
    await waitFor(() => expect(screen.getByLabelText("Workout name")).toBeTruthy());
    click("Save");
    await waitFor(() => expect(screen.queryByLabelText("Workout name")).toBeNull());
    expect(props.save).toHaveBeenCalledTimes(2);
  });
  it("adds a meal with trimmed individual items", async () => {
    const props = arrange();
    render(<FitnessDay {...props} />);
    click("Add meal");
    change("Meal name", "Snack");
    change("Time", "16:30");
    change("Items (one per line)", "Fruit \n\n  Toast ");
    click("Save");
    await waitFor(() => expect(screen.queryByLabelText("Meal name")).toBeNull());
    expect(props.save).toHaveBeenCalledExactlyOnceWith({
      action: "meal",
      items: ["Fruit", "Toast"],
      time: "16:30",
      title: "Snack",
    });
  });
  it("allows inspection but no edits without a writer and disables controls while saving", () => {
    const props = arrange();
    const { rerender } = render(<FitnessDay {...props} save={undefined} />);
    expect(screen.queryByRole("button", { name: "Add workout" })).toBeNull();
    click(meal.title);
    expect(props.onSelect).toHaveBeenCalledWith(meal.id);
    fireEvent.click(screen.getByRole("checkbox", { name: meal.title }));
    expect(props.save).not.toHaveBeenCalled();
    rerender(<FitnessDay {...props} pending selectedId={meal.id} />);
    expect(
      (screen.getByRole("button", { name: "Mark as eaten" }) as HTMLButtonElement).disabled,
    ).toBe(true);
    fireEvent.click(screen.getByRole("checkbox", { name: "Spinach" }));
    expect(props.save).not.toHaveBeenCalled();
  });
  it("uses the current language and handles a stale selection without rendering old details", () => {
    render(
      <LocaleProvider locale="tr">
        <FitnessDay {...arrange()} activities={[]} selectedId="gone" />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "Öğün ekle" })).toBeTruthy();
    expect(screen.queryByText(meal.title)).toBeNull();
  });
});
