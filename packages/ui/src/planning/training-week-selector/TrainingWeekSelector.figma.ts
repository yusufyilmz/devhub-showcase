// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1946-1491
// source=packages/ui/src/planning/training-week-selector/TrainingWeekSelector.tsx
// component=TrainingWeekSelector

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("Viewport", { "375": "compact", "1440": "wide" });
const selectedIndex = instance.getEnum("Selected", {
  Fri: 4,
  Mon: 0,
  Sat: 5,
  Sun: 6,
  Thu: 3,
  Tue: 1,
  Wed: 2,
});

export default {
  example: figma.code`<TrainingWeekSelector${renderProp("size", size)} eyebrow="Training week" days={days}${renderProp("selectedIndex", selectedIndex)} title={selectedDayTitle} />`,
  id: "mydevstudio-v2-training-week-selector",
  imports: ['import { TrainingWeekSelector } from "@shared/ui/training-week-selector";'],
  metadata: { nestable: false },
};
