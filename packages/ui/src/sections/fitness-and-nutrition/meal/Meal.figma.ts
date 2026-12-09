// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4352
// source=packages/ui/src/sections/fitness-and-nutrition/meal/MealSection.tsx
// component=Meal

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
const logged = instance.getEnum("Layout", { Checklist: false, Logged: true });
const ingredientText = instance.findLayers((layer) => layer.type === "TEXT");
const checks = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Checkbox",
);
const actions = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Button",
);
const items: { id: string; title: string; detail: string; checked: boolean }[] = [];
for (let index = 0; index + 1 < ingredientText.length; index += 2) {
  const title = ingredientText[index];
  const quantity = ingredientText[index + 1];
  const check = checks[index / 2];
  if (title.type === "TEXT" && quantity.type === "TEXT") {
    items.push({
      checked:
        Boolean(logged) ||
        (check?.type === "INSTANCE" &&
          check.getEnum("state", { checked: true, indeterminate: false, unchecked: false }) ===
            true),
      detail: quantity.textContent,
      id: `ingredient-${index / 2 + 1}`,
      title: title.textContent,
    });
  }
}
const actionLabel = actions[0]?.type === "INSTANCE" ? actions[0].getString("Label") : "";
const backLabel = actions[1]?.type === "INSTANCE" ? actions[1].getString("Label") : "";
const props = {
  ...headingProps,
  items,
  labels: {
    logged: "Logged",
    markEaten: logged ? "Mark eaten" : actionLabel,
    undo: logged ? actionLabel : "Undo meal log",
  },
  logged,
  loggedDescription: logged ? headingProps.description : undefined,
};

export default {
  example: figma.code`<Meal {...${JSON.stringify(props, null, 2)}} backToToday={{ label: ${JSON.stringify(backLabel)}, onClick: handleBackToToday }} onItemChange={handleItemChange} onLoggedChange={handleLoggedChange} />`,
  id: "mydevstudio-sections-meal",
  imports: ['import { Meal } from "@shared/ui/sections/fitness-and-nutrition";'],
  metadata: { nestable: true },
};
