import type { Task, TaskKind } from "@internal/types";

export function canAddPlanSubtask(task: Task) {
  return !["set", "supplement", "water"].includes(task.kind);
}

export function resolvePlanTaskPath(
  plan: Task,
  pathIds: readonly string[],
  templates: readonly Task[],
) {
  const path = [plan];
  let current = plan;
  for (const id of pathIds) {
    const child = templates.find(
      (task) => task.id === id && task.parentId === current.id && !task.archived,
    );
    if (!child) break;
    path.push(child);
    current = child;
  }
  return path;
}

export function defaultChildTaskKind(parent?: Task): TaskKind {
  switch (parent?.kind) {
    case "gym":
      return "workout";
    case "exercise":
      return "set";
    case "workout":
    case "superset":
      return "exercise";
    default:
      return "meal";
  }
}
