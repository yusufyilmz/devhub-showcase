import { describe, expect, it } from "vitest";

import { validateWorkspace } from "@internal/types";

import { MealPlanningService } from "../meal/planning";
import { starterWorkspace } from "../workspace/defaults";
import { changeFitnessDay, fitnessDay } from "./day";
import type { FitnessChange } from "./day-contracts";

const date = "2026-12-19";
const now = new Date(`${date}T10:00:00Z`);
function apply(change: FitnessChange, state = starterWorkspace()) {
  const result = changeFitnessDay({ revision: 0, state }, { change, date, revision: 0 }, now);
  validateWorkspace(result);
  return result;
}
describe("Fitness day compatibility", () => {
  it("counts the parent only when planning meals with checklist items", () => {
    const state = apply({
      action: "meal",
      items: ["Rice", "Beans"],
      time: "12:30",
      title: "Lunch",
    });
    expect(new MealPlanningService().planWeek(state, date).map((meal) => meal.title)).toEqual([
      "Lunch",
    ]);
  });
  it("finishes active sets and never rewrites skipped work", () => {
    const state = apply({ action: "workout", reps: 8, sets: 2, time: "17:30", title: "Rows" });
    const [first, second] = state.tasks.filter((t) => t.kind === "set");
    if (!first || !second) throw new Error("Missing sets");
    first.status = "skipped";
    const saved = apply({ action: "log", id: second.id, kg: 5, reps: 8 }, state);
    const activity = fitnessDay({ revision: 1, state: saved }, now).activities[0];
    expect(activity?.completed).toBe(true);
    if (!activity) throw new Error("Missing exercise");
    const done = apply({ action: "complete", done: true, id: activity.id }, saved);
    const reopened = apply({ action: "complete", done: false, id: activity.id }, done);
    expect(reopened.tasks.find((t) => t.id === first.id)?.status).toBe("skipped");
    expect(reopened.tasks.find((t) => t.id === second.id)?.status).toBe("pending");
  });
});
