// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4068
// source=packages/ui/src/sections/fitness-and-nutrition/fitness-metrics/FitnessMetrics.tsx
// component=FitnessMetrics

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
const layout = instance.getEnum("Layout", { Dashboard: "dashboard", Summary: "summary" });

function text(name: string) {
  const node = instance.findText(name);
  return node.type === "TEXT" ? node.textContent : "";
}

function numeric(label: string) {
  return Number(label.match(/[\d]+(?:[.,]\d+)?/)?.[0]?.replace(",", ".") ?? 0);
}

function summaryExample() {
  const waterTitle = text("Water · 2 L goal");
  const water = text("1.2 L");
  const meals = text("2 / 3");
  const [loggedMeals, plannedMeals] = meals.split("/");
  const labels = instance.findLayers((layer) => layer.type === "TEXT" && layer.name === "Value");
  const summary = {
    ...headingProps,
    layout: "summary",
    metrics: [
      {
        current: numeric(water),
        goal: numeric(waterTitle),
        id: "water",
        label: waterTitle,
        summary: labels[0]?.type === "TEXT" ? labels[0].textContent : water,
        value: water,
      },
      {
        current: numeric(loggedMeals ?? ""),
        goal: numeric(plannedMeals ?? ""),
        id: "meals",
        label: text("Meals logged"),
        summary: labels[1]?.type === "TEXT" ? labels[1].textContent : meals,
        value: meals,
      },
    ],
    nextSession: { label: text("Next · Strength session"), time: text("18:00") },
  };
  return figma.code`<FitnessMetrics {...${JSON.stringify(summary, null, 2)}} />`;
}
function dashboardExample() {
  const progress = instance.findInstance("Daily progress · leaf tasks");
  const hydration = instance.findInstance("Hydration");
  const meal = instance.findInstance("Upcoming meal");
  const action = hydration.type === "INSTANCE" ? hydration.findInstance("Log 250 ml") : undefined;
  const open = meal.type === "INSTANCE" ? meal.findInstance("View lunch") : undefined;

  const amount = hydration.type === "INSTANCE" ? hydration.getString("Amount") : "";
  const goal = hydration.type === "INSTANCE" ? hydration.getString("Goal") : "";
  const goalAmount = numeric(goal);
  const dashboard = {
    ...headingProps,
    layout: "dashboard",
    progress:
      progress.type === "INSTANCE"
        ? {
            label: progress.getString("Title"),
            note: progress.getString("Counting note"),
            percent: numeric(progress.getString("Percent")),
            summary: progress.getString("Summary"),
          }
        : undefined,
  };
  const hydrationProps = {
    goal,
    label: hydration.type === "INSTANCE" ? hydration.getString("Title") : "",
    logLabel: action?.type === "INSTANCE" ? action.getString("Label") : "",
    ratio: goalAmount ? numeric(amount) / goalAmount : 0,
    value: amount,
  };
  const mealProps =
    meal.type === "INSTANCE"
      ? {
          detail: meal.getString("Description"),
          label: meal.getString("Label"),
          name: meal.getString("Title"),
          openLabel: open?.type === "INSTANCE" ? open.getString("Label") : "",
          time: meal.getString("Time"),
        }
      : undefined;
  return figma.code`<FitnessMetrics {...${JSON.stringify(dashboard, null, 2)}} hydration={{ ...${JSON.stringify(hydrationProps, null, 2)}, onLog: handleLogWater }} meal={{ ...${JSON.stringify(mealProps, null, 2)}, onOpen: handleOpenMeal }} />`;
}
export default {
  example: layout === "dashboard" ? dashboardExample() : summaryExample(),
  id: "mydevstudio-sections-fitness-metrics",
  imports: ['import { FitnessMetrics } from "@shared/ui/sections/fitness-and-nutrition";'],
  metadata: { nestable: true },
};
