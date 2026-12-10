// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13020
// source=packages/ui-v2/src/planning/scheduling-day-heading/SchedulingDayHeading.tsx
// component=SchedulingDayHeading

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { default: "default", selected: "selected" });

export default {
  example: figma.code`<SchedulingDayHeading${renderProp("weekday", instance.getString("Weekday#795:158"))}${renderProp("date", instance.getString("Date#795:161"))}${renderProp("state", state)} />`,
  id: "mydevstudio-v2-scheduling-day-heading",
  imports: ['import { SchedulingDayHeading } from "@shared/ui-v2/scheduling-day-heading";'],
  metadata: { nestable: true },
};
