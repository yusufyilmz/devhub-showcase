// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=803-15355
// source=packages/ui/src/planning/availability/Availability.tsx
// component=AvailabilitySchedule

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("layout", layout)}`;

export default {
  example: figma.code`<AvailabilitySchedule${props} value={value} />`,
  id: "mydevstudio-availability-schedule",
  imports: ['import { AvailabilitySchedule } from "@shared/ui/planning";'],
};
