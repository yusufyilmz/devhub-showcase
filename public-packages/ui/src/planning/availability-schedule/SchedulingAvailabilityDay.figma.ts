// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13202
// source=public-packages/ui/src/planning/availability-schedule/SchedulingAvailabilityDay.tsx
// component=SchedulingAvailabilityDay

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const state = instance.getEnum("state", {
  available: "available",
  invalid: "invalid",
  split: "split",
  unavailable: "unavailable",
});

export default {
  example: figma.code`<SchedulingAvailabilityDay${renderProp("day", instance.getString("Day"))}${renderProp("layout", layout)}${renderProp("state", state)} onEnabledChange={onEnabledChange}${state === "unavailable" ? figma.code` />` : figma.code` onAddWindow={onAddWindow}>{windows}</SchedulingAvailabilityDay>`}`,
  id: "mydevstudio-v2-scheduling-availability-day",
  imports: [
    'import { SchedulingAvailabilityDay } from "@mydevstudio/ui/scheduling-availability-day";',
  ],
  metadata: { nestable: true },
};
