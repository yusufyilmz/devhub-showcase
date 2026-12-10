// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=803-15355
// source=packages/ui-v2/src/planning/availability-schedule/AvailabilitySchedule.tsx
// component=AvailabilitySchedule

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<AvailabilitySchedule${renderProp("title", instance.getString("Title#803:10"))}${renderProp("description", instance.getString("Description#803:13"))} days={days} />`,
  id: "mydevstudio-v2-availability-schedule",
  imports: ['import { AvailabilitySchedule } from "@shared/ui-v2/availability-schedule";'],
  metadata: { nestable: true },
};
