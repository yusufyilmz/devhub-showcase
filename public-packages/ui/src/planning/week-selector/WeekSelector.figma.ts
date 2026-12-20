// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1946-1491
// source=public-packages/ui/src/planning/week-selector/WeekSelector.tsx
// component=WeekSelector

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
  example: figma.code`<WeekSelector${renderProp("size", size)} eyebrow="This week" days={days}${renderProp("selectedIndex", selectedIndex)} title={selectedDayTitle} description={selectedDaySummary} onSelect={setSelectedIndex} />`,
  id: "mydevstudio-v2-training-week-selector",
  imports: ['import { WeekSelector } from "@mydevstudio/ui/week-selector";'],
  metadata: { nestable: false },
};
