// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13157
// source=public-packages/ui/src/planning/availability-schedule/SchedulingTimeWindow.tsx
// component=SchedulingTimeWindow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { default: "default", invalid: "invalid" });

export default {
  example: figma.code`<SchedulingTimeWindow startTime="09:00"${renderProp("endTime", state === "invalid" ? "08:00" : "17:00")}${renderProp("state", state)}${renderProp("validationMessage", state === "invalid" ? "End time must be after start time." : undefined)} onStartTimeChange={onStartTimeChange} onEndTimeChange={onEndTimeChange} onRemove={onRemove} />`,
  id: "mydevstudio-v2-scheduling-time-window",
  imports: ['import { SchedulingTimeWindow } from "@mydevstudio/ui/scheduling-time-window";'],
  metadata: { nestable: true },
};
