// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4254
// source=packages/ui/src/sections/fitness-and-nutrition/workout/WorkoutSection.tsx
// component=Workout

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
  "Exercise plan": "exercise-plan",
  "Set logger": "set-logger",
});
const phase = instance.getEnum("State", {
  "Last set": "last-set",
  Logged: "logged",
  Overview: "overview",
  Rest: "rest",
  "Working set": "working-set",
});
const buttons = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Button",
);
const badges = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Badge",
);
const checks = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Checkbox",
);
const lines = instance.findLayers((layer) => layer.type === "TEXT");
function text(name: string) {
  const node = instance.findText(name);
  return node.type === "TEXT" ? node.textContent : "";
}
const status = badges[0]?.type === "INSTANCE" ? badges[0].getString("Label") : "";
const primary = buttons[0]?.type === "INSTANCE" ? buttons[0].getString("Label") : "";
function planExample() {
  const back = buttons[1]?.type === "INSTANCE" ? buttons[1].getString("Label") : "";
  const exercises = ["Goblet squat", "Dumbbell press", "Row", "Hip hinge", "Plank"].map(
    (name, index) => {
      const position = lines.findIndex((layer) => layer.type === "TEXT" && layer.name === name);
      const title = lines[position];
      const sets = lines[position + 1];
      const check = checks[index];
      const checked =
        check?.type === "INSTANCE" &&
        check.getEnum("state", { checked: true, indeterminate: false, unchecked: false });
      return {
        completed: checked,
        id: `exercise-${index + 1}`,
        sets: sets?.type === "TEXT" ? sets.textContent : "",
        status:
          checked && badges[1]?.type === "INSTANCE" ? badges[1].getString("Label") : undefined,
        title: title?.type === "TEXT" ? title.textContent : name,
      };
    },
  );
  const notes = instance.findInstance("MyDevStudio / Textarea");
  const plan = {
    ...headingProps,
    exercises,
    layout: "exercise-plan",
    progress: text("Summary"),
    startLabel: primary,
    status,
  };
  const notesProps = {
    placeholder: notes.type === "INSTANCE" ? notes.getString("Text") : "",
    title: text("Title"),
  };
  return figma.code`<Workout {...${JSON.stringify(plan, null, 2)}} notes={{ ...${JSON.stringify(notesProps)}, value: notes, onChange: setNotes }} back={{ label: ${JSON.stringify(back)}, invoke: handleBackToToday }} onStart={handleStartSet} onToggleExercise={handleToggleExercise} />`;
}
function loggerExample() {
  const setDetail = instance.findInstance("Set detail");
  const prefix = phase === "rest" ? "Rest " : phase === "logged" ? "Logged " : "";
  function detailProperty(key: string) {
    return setDetail.type === "INSTANCE"
      ? setDetail.getString(prefix ? prefix + key.toLowerCase() : key)
      : "";
  }
  const setRows = instance.findLayers(
    (layer) => layer.type === "INSTANCE" && /^Set \d+$/.test(layer.name),
  );
  const history = {
    sets: setRows.flatMap((row) => {
      if (row.type !== "INSTANCE") return [];
      const badge = row.findInstance("Status");
      return [
        {
          detail: row.getString("Result"),
          id: row.id,
          label: row.getString("Set"),
          state: badge.type === "INSTANCE" ? badge.getString("Label") : "",
        },
      ];
    }),
    title: text("Title"),
  };
  const logger = {
    ...headingProps,
    caption: detailProperty("Detail"),
    context: detailProperty("Context"),
    exercise: detailProperty("Value"),
    history,
    layout: "set-logger",
    phase,
    progress: text("Set progress"),
    restRemaining: phase === "rest" ? detailProperty("Value") : undefined,
    setLabel: text("Heading"),
    status,
  };
  if (phase !== "working-set" && phase !== "last-set")
    return figma.code`<Workout {...${JSON.stringify(logger, null, 2)}} action={{ label: ${JSON.stringify(primary)}, invoke: handleSetAction }} />`;
  const reps = setDetail.type === "INSTANCE" ? setDetail.findInstance("Reps input") : undefined;
  const load =
    setDetail.type === "INSTANCE" ? setDetail.findInstance("Load (kg) input") : undefined;
  const fields =
    setDetail.type === "INSTANCE"
      ? setDetail.findLayers((layer) => layer.type === "TEXT" && layer.name === "Label")
      : [];
  const inputs = {
    load: load?.type === "INSTANCE" ? load.getString("Text") : "",
    loadLabel: fields[1]?.type === "TEXT" ? fields[1].textContent : "Load (kg)",
    reps: reps?.type === "INSTANCE" ? reps.getString("Text") : "",
    repsLabel: fields[0]?.type === "TEXT" ? fields[0].textContent : "Reps",
  };
  return figma.code`<Workout {...${JSON.stringify(logger, null, 2)}} inputs={{ ...${JSON.stringify(inputs)}, onChange: handleSetChange }} action={{ label: ${JSON.stringify(primary)}, invoke: handleSetAction }} />`;
}
export default {
  example: layout === "exercise-plan" ? planExample() : loggerExample(),
  id: "mydevstudio-sections-workout",
  imports: ['import { Workout } from "@shared/ui/sections/fitness-and-nutrition";'],
  metadata: { nestable: true },
};
