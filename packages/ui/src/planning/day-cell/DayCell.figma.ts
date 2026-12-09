// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-12931
// source=packages/ui/src/planning/day-cell/DayCell.tsx
// component=DayCell

import figma from "figma";

const instance = figma.selectedInstance;
const presentation = instance.getEnum("presentation", { compact: "compact", full: "full" });
const state = instance.getEnum("state", {
  default: "default",
  outside: "outside",
  selected: "selected",
  today: "today",
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("presentation", presentation)}${renderProp("state", state)}`;

export default {
  example: figma.code`<DayCell${props} date={9} />`,
  id: "mydevstudio-scheduling-day-cell",
  imports: ['import { DayCell } from "@shared/ui/planning";'],
};
