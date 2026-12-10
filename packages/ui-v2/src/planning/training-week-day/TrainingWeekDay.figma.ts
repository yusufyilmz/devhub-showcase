// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1946-963
// source=packages/ui-v2/src/planning/training-week-day/TrainingWeekDay.tsx
// component=TrainingWeekDay

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("Size", { Compact: "compact", Wide: "wide" });
const selected = instance.getEnum("Selected", { No: "false", Yes: "true" });

export default {
  example: figma.code`<TrainingWeekDay${renderProp("size", size)}${renderProp("selected", selected)}${renderProp("weekday", instance.getString("Weekday#1946:0"))}${renderProp("date", instance.getString("Date#1946:5"))}${renderProp("plan", instance.getString("Plan#1946:10"))} />`,
  id: "mydevstudio-v2-training-week-day",
  imports: ['import { TrainingWeekDay } from "@shared/ui-v2/training-week-day";'],
  metadata: { nestable: false },
};
