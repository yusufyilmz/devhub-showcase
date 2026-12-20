// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13020
// source=public-packages/ui/src/planning/event-calendar/SchedulingDayHeading.tsx
// component=SchedulingDayHeading

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { default: "default", selected: "selected" });

export default {
  example: figma.code`<SchedulingDayHeading${renderProp("weekday", instance.getString("Weekday"))}${renderProp("date", instance.getString("Date"))}${renderProp("state", state)} />`,
  id: "mydevstudio-v2-scheduling-day-heading",
  imports: ['import { SchedulingDayHeading } from "@mydevstudio/ui/scheduling-day-heading";'],
  metadata: { nestable: true },
};
