// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4129
// source=packages/ui/src/sections/fitness-and-nutrition/fitness-agenda/FitnessAgendaSection.tsx
// component=FitnessAgenda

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
  "Daily schedule": "daily-schedule",
  "Workout focus": "workout-focus",
});
const focused = layout === "workout-focus";
function text(name: string) {
  const node = instance.findText(name);
  return node.type === "TEXT" ? node.textContent : "";
}
const checks = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Checkbox",
);
const badge = instance.findInstance("MyDevStudio / Badge");
const workoutLabel = instance.findInstance("Workout label");
const activities = [
  ["mobility", "Mobility", "10 minutes", "07:30", "Activity"],
  ["lunch", "Lunch", "Quinoa bowl", "12:30", "Utensils"],
  ["strength", "Strength", "5 exercises", "18:00", "Dumbbell"],
].map(([id, name, detail, time, icon], index) => {
  const linked =
    focused && id !== "strength" ? instance.findInstance(`Schedule · ${name}`) : undefined;
  const check = checks[focused ? 0 : index];
  const activity = {
    completed:
      linked?.type === "INSTANCE"
        ? linked.getEnum("State", { Completed: true, Pending: false })
        : check?.type === "INSTANCE" &&
          check.getEnum("state", { checked: true, indeterminate: false, unchecked: false }),
    description: linked?.type === "INSTANCE" ? linked.getString("Description") : text(detail),
    id,
    time: linked?.type === "INSTANCE" ? linked.getString("Time") : text(time),
    title: linked?.type === "INSTANCE" ? linked.getString("Title") : text(name),
  };
  return `{ ...${JSON.stringify(activity)}, icon: <${icon} aria-hidden="true" className="size-5" /> }`;
});
const props = {
  ...headingProps,
  completedLabel: badge.type === "INSTANCE" ? badge.getString("Label") : undefined,
  focusedActivityId: focused ? "strength" : undefined,
  layout,
  markCompleteLabel: focused ? text("Completion label") : undefined,
  workoutLabel: workoutLabel.type === "INSTANCE" ? workoutLabel.getString("Text") : undefined,
};

export default {
  example: figma.code`<FitnessAgenda {...${JSON.stringify(props, null, 2)}} activities={[${activities.join(",\n")}]} onOpen={handleOpenActivity} onToggleComplete={handleToggleActivity} />`,
  id: "mydevstudio-sections-fitness-agenda",
  imports: [
    'import { FitnessAgenda } from "@shared/ui/sections/fitness-and-nutrition";',
    'import { Activity, Dumbbell, Utensils } from "lucide-react";',
  ],
  metadata: { nestable: true },
};
