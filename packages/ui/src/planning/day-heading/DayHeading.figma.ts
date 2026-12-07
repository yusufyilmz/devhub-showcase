// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13020
// source=packages/ui/src/planning/day-heading/DayHeading.tsx
// component=DayHeading

import figma from "figma";

const instance = figma.selectedInstance;
const selected = instance.getEnum("state", { default: false, selected: true });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("selected", selected)}`;

export default {
  example: figma.code`<DayHeading${props} date={9} weekday="Wed" />`,
  id: "mydevstudio-scheduling-day-heading",
  imports: ['import { DayHeading } from "@shared/ui/planning";'],
};
