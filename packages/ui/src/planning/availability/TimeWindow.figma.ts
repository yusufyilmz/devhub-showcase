// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13157
// source=packages/ui/src/planning/availability/Availability.tsx
// component=TimeWindow

import figma from "figma";

const instance = figma.selectedInstance;
const end = instance.getEnum("state", { default: "17:00", invalid: "08:00" });

export default {
  example: figma.code`<TimeWindow value={{ start: "09:00", end: "${end}" }} />`,
  id: "mydevstudio-scheduling-time-window",
  imports: ['import { TimeWindow } from "@shared/ui/planning";'],
};
