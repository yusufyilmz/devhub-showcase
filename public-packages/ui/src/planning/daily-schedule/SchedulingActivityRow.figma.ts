// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=452-9611
// source=public-packages/ui/src/planning/daily-schedule/SchedulingActivityRow.tsx
// component=SchedulingActivityRow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", { Compact: "compact", Wide: "wide" });
const state = instance.getEnum("State", { Completed: "completed", Pending: "pending" });

export default {
  example: figma.code`<SchedulingActivityRow${renderProp("time", instance.getString("Time"))}${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))}${renderProp("layout", layout)}${renderProp("state", state)} onCompletedChange={onCompletedChange} onOpen={onOpen} />`,
  id: "mydevstudio-v2-scheduling-activity-row",
  imports: ['import { SchedulingActivityRow } from "@mydevstudio/ui/scheduling-activity-row";'],
  metadata: { nestable: true },
};
