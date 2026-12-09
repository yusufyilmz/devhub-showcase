// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4183
// source=packages/ui/src/sections/fitness-and-nutrition/fitness-week/FitnessWeekSection.tsx
// component=FitnessWeek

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
  "Training and meals": "training-and-meals",
  "Week overview": "week-overview",
});
const texts = instance.findLayers((layer) => layer.type === "TEXT");
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => {
  const labelIndex = texts.findIndex((layer) => layer.type === "TEXT" && layer.name === day);
  const label = texts[labelIndex];
  const training = texts[labelIndex + 1];
  const note = texts[labelIndex + 2];
  const meal = texts.find((layer) => layer.type === "TEXT" && layer.name === "3 meals");
  const mealNote = texts.find((layer) => layer.type === "TEXT" && layer.name === "Planned");
  return {
    id: day.toLowerCase(),
    label: label?.type === "TEXT" ? label.textContent : day,
    meals: day === "Wed" && meal?.type === "TEXT" ? meal.textContent : undefined,
    mealsNote: day === "Wed" && mealNote?.type === "TEXT" ? mealNote.textContent : undefined,
    today: day === "Wed",
    training: training?.type === "TEXT" ? training.textContent : "",
    trainingCompleted: note?.type === "TEXT" && note.name === "Done",
    trainingKind: ["strength", "cardio", "strength", "rest", "cardio"][index],
    trainingNote:
      note?.type === "TEXT" && ["Done", "18:00", "07:00"].includes(note.name)
        ? note.textContent
        : undefined,
  };
});
const lanes = texts.filter((layer) => layer.type === "TEXT" && layer.name === "Lane heading");
const training = lanes[0];
const meals = lanes[1];
const props = {
  ...headingProps,
  days,
  layout,
  mealsHeading: meals?.type === "TEXT" ? meals.textContent : undefined,
  trainingHeading: training?.type === "TEXT" ? training.textContent : undefined,
};

export default {
  example: figma.code`<FitnessWeek {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-sections-fitness-week",
  imports: ['import { FitnessWeek } from "@shared/ui/sections/fitness-and-nutrition";'],
  metadata: { nestable: true },
};
