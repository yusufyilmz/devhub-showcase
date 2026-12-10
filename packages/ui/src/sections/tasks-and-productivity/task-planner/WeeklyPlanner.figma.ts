// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-3989
// source=packages/ui/src/sections/tasks-and-productivity/task-planner/WeeklyPlannerSection.tsx
// component=WeeklyPlanner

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
  "Compact agenda": "agenda",
  "Week overview": "overview",
});
const text = (name: string) => {
  const match = instance.findText(name);
  return match.type === "TEXT" ? match.textContent : name;
};
const groups = [
  [["Supplier call", "Done"]],
  [["Rota", "Overdue"]],
  [
    ["Open the shutters", "08:00 · Done"],
    ["Order seasonal greens", "09:00"],
    ["Confirm Saturday booking", "11:30"],
    ["Update the menu draft", "15:00"],
  ],
  [["Supper prep", "17:00"]],
  [],
];
const labels = ["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11"];
const days = groups.map((group, index) => ({
  items: group.map(([name, meta], position) => {
    const value = text(meta);
    const time = value.match(/\b\d{1,2}:\d{2}\b/)?.[0];
    return {
      completed: meta.includes("Done"),
      id: `task-${index}-${position}`,
      overdue: meta === "Overdue",
      time,
      title: text(name),
    };
  }),
  label: text(labels[index]),
}));
const props = {
  ...headingProps,
  labels: { done: text("Done"), empty: text("Empty day"), overdue: text("Overdue") },
  layout,
};

export default {
  example: figma.code`<WeeklyPlanner {...${JSON.stringify(props, null, 2)}} days={${JSON.stringify(days, null, 2)}.map((day, i) => ({ ...day, date: weekDates[i] }))} currentDate={currentDate} />`,
  id: "mydevstudio-sections-weekly-planner",
  imports: ['import { WeeklyPlanner } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
