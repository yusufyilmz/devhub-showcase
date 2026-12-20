import { describe, expect, it } from "vitest";

import { createTask, taskSchema, validateWorkspace, workspaceSchema } from "@internal/types";

import { seedWorkspace } from "../../db/seed";
import { canAddPlanSubtask, defaultChildTaskKind, resolvePlanTaskPath, TaskService } from "./index";

const exerciseDetails = {
  legacySets: [
    {
      actualReps: 10,
      archived: false,
      id: "fixture-set",
      notes: "Fictional saved note",
      status: "done" as const,
      targetReps: 12,
      title: "Set 1",
      weightKg: 20,
    },
  ],
  prescription: "Fictional exercise prescription",
  type: "exercise" as const,
};
describe("standalone Fitness OS stored task compatibility", () => {
  it("retains exercise prescriptions, archived flags and logged set history when parsing and editing", () => {
    const state = seedWorkspace();
    const exercise = state.tasks.find((task) => task.kind === "exercise")!;
    exercise.details = exerciseDetails;
    const workout = state.tasks.find((task) => task.kind === "workout")!;
    workout.details = { postponed: true, type: "workout" };
    const parsed = workspaceSchema.parse(state);
    expect(() => validateWorkspace(parsed)).not.toThrow();
    expect(parsed.tasks.find((task) => task.id === exercise.id)?.details).toEqual(exerciseDetails);
    const saved = new TaskService().save(parsed, { ...exercise, title: "Updated fictional title" });
    expect(saved.tasks.find((task) => task.id === exercise.id)?.details).toEqual(exerciseDetails);
    expect(saved.tasks.find((task) => task.id === workout.id)?.details).toEqual({
      postponed: true,
      type: "workout",
    });
  });
  it("continues to accept earlier basic exercise/workout documents and rejects incorrect detail types", () => {
    const state = seedWorkspace();
    expect(() => validateWorkspace(workspaceSchema.parse(state))).not.toThrow();
    const meal = state.tasks.find((task) => task.kind === "meal")!;
    meal.details = exerciseDetails;
    expect(() => validateWorkspace(state)).toThrow("Invalid details");
  });
  it("validates stored set logs rather than silently dropping invalid or unknown data", () => {
    const task = createTask({
      details: exerciseDetails,
      id: "exercise",
      kind: "exercise",
      title: "Fictional exercise",
    });
    expect(taskSchema.parse(task).details).toEqual(exerciseDetails);
    expect(() =>
      taskSchema.parse({
        ...task,
        details: {
          ...exerciseDetails,
          legacySets: [{ ...exerciseDetails.legacySets[0], actualReps: -1 }],
        },
      }),
    ).toThrow();
    expect(() => taskSchema.parse({ ...task, details: { type: "unrecognized" } })).toThrow();
  });
});

describe("task plan rules", () => {
  it("uses the valid prefix of a path when a child is archived or belongs to another parent", () => {
    const plan = createTask({ id: "plan", kind: "gym", title: "Plan" });
    const workout = createTask({
      id: "workout",
      kind: "workout",
      parentId: plan.id,
      title: "Workout",
    });
    const archived = {
      ...createTask({ id: "archived", kind: "exercise", parentId: workout.id, title: "Archived" }),
      archived: true,
    };
    expect(resolvePlanTaskPath(plan, [workout.id, archived.id], [workout, archived])).toEqual([
      plan,
      workout,
    ]);
    expect(resolvePlanTaskPath(plan, [archived.id, workout.id], [workout, archived])).toEqual([
      plan,
    ]);
  });

  it("preserves the default child kinds and leaf controls", () => {
    const gym = createTask({ id: "gym", kind: "gym", title: "Gym" });
    const exercise = createTask({ id: "exercise", kind: "exercise", title: "Exercise" });
    const set = createTask({ id: "set", kind: "set", title: "Set" });
    expect(defaultChildTaskKind(gym)).toBe("workout");
    expect(defaultChildTaskKind(exercise)).toBe("set");
    expect(defaultChildTaskKind()).toBe("meal");
    expect(canAddPlanSubtask(exercise)).toBe(true);
    expect(canAddPlanSubtask(set)).toBe(false);
  });
});
