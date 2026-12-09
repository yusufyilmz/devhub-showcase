// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13202
// source=packages/ui/src/planning/availability/Availability.tsx
// component=AvailabilityDay

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const enabled = instance.getEnum("state", {
  available: true,
  invalid: true,
  split: true,
  unavailable: false,
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("layout", layout)}${renderProp("enabled", enabled)}`;

export default {
  example: figma.code`<AvailabilityDay${props} day="Monday" windows={windows} />`,
  id: "mydevstudio-scheduling-availability-day",
  imports: ['import { AvailabilityDay } from "@shared/ui/planning";'],
};
