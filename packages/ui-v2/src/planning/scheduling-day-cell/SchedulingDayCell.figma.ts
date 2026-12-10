// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-12931
// source=packages/ui-v2/src/planning/scheduling-day-cell/SchedulingDayCell.tsx
// component=SchedulingDayCell

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("presentation", { compact: "compact", full: "full" });
const state = instance.getEnum("state", {
  default: "default",
  outside: "outside",
  selected: "selected",
  today: "today",
});

export default {
  example: figma.code`<SchedulingDayCell${renderProp("date", instance.getString("Date#795:95"))}${renderProp("presentation", presentation)}${renderProp("state", state)}${renderProp("moreLabel", instance.getBoolean("Show overflow#795:131") ? instance.getString("Overflow#795:122") : undefined)}${renderProp("count", instance.getBoolean("Show count#795:149") ? instance.getString("Count#795:140") : undefined)} />`,
  id: "mydevstudio-v2-scheduling-day-cell",
  imports: ['import { SchedulingDayCell } from "@shared/ui-v2/scheduling-day-cell";'],
  metadata: { nestable: true },
};
