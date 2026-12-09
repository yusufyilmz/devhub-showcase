// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-3910
// source=packages/ui/src/sections/tasks-and-productivity/task-planner/DailyTasksSection.tsx
// component=DailyTasks

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("Section heading");
const headingProps = {
  description:
    heading.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : "",
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : "",
  title: heading.type === "INSTANCE" ? heading.getString("title") : "",
};
const layout = instance.getEnum("Layout", {
  "Daily list": "daily-list",
  "Focus session": "focus-session",
  "Inline edit": "inline-edit",
  "Task grid": "task-grid",
});
const text = (name: string) => {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : name;
};
const checks = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Checkbox",
);
const badges = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Badge",
);
const items = [
  ["greens", "Order seasonal greens", "Kitchen", "09:00"],
  ["booking", "Confirm Saturday booking", "Front of house", "11:30"],
  ["menu", "Update the menu draft", "Site", "15:00"],
  ["shutters", "Open the shutters", "Done", "08:00"],
].map(([id, name, source, time], index) => {
  const check = checks[index];
  const badge = index === 0 ? badges[0] : index === 3 ? badges[1] : undefined;
  return {
    completed:
      check?.type === "INSTANCE"
        ? check.getEnum("state", { checked: true, indeterminate: false, unchecked: false }) === true
        : id === "shutters",
    id,
    source: text(source),
    status: badge?.type === "INSTANCE" ? badge.getString("Label") : undefined,
    time: text(time),
    title: text(name),
  };
});
const props = {
  ...headingProps,
  initialEditedTaskId: layout === "inline-edit" ? "menu" : undefined,
  items,
  layout,
};
export default {
  example:
    layout === "focus-session"
      ? figma.code`<DailyTasks {...${JSON.stringify(props, null, 2)}} labels={taskLabels} focusSession={focusSession} onSave={saveTask} onToggle={toggleTask} />`
      : figma.code`<DailyTasks {...${JSON.stringify(props, null, 2)}} labels={taskLabels} openWeek={openWeekAction} onSave={saveTask} onToggle={toggleTask} />`,
  id: "mydevstudio-sections-daily-tasks",
  imports: ['import { DailyTasks } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
