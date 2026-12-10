// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1946-963
// source=packages/ui-v2/src/planning/training-week-selector/TrainingWeekSelector.tsx
// component=TrainingWeekSelector

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("Viewport", { "375": "compact", "1440": "wide" });

export default {
  example: figma.code`<TrainingWeekSelector${renderProp("size", size)}${renderProp("eyebrow", "Training week")} days={days} selectedIndex={1} title="Tuesday, 8 December" />`,
  id: "mydevstudio-v2-training-week-selector",
  imports: ['import { TrainingWeekSelector } from "@shared/ui-v2/training-week-selector";'],
  metadata: { nestable: false },
};
