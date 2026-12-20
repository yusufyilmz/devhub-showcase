// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1946-963
// source=public-packages/ui/src/planning/week-selector/WeekDay.tsx
// component=WeekDay

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("Size", { Compact: "compact", Wide: "wide" });
const selected = instance.getEnum("Selected", { No: false, Yes: true });

export default {
  example: figma.code`<WeekDay${renderProp("size", size)}${renderProp("selected", selected)}${renderProp("weekday", instance.getString("Weekday"))}${renderProp("date", instance.getString("Date"))}${renderProp("plan", size === "wide" ? instance.getString("Plan") : undefined)} onClick={onClick} />`,
  id: "mydevstudio-v2-training-week-day",
  imports: ['import { WeekDay } from "@mydevstudio/ui/week-selector";'],
  metadata: { nestable: false },
};
