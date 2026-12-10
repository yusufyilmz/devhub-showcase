// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=452-9611
// source=packages/ui-v2/src/planning/scheduling-activity-row/SchedulingActivityRow.tsx
// component=SchedulingActivityRow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", { Compact: "compact", Wide: "wide" });
const state = instance.getEnum("State", { Completed: "completed", Pending: "pending" });

export default {
  example: figma.code`<SchedulingActivityRow${renderProp("time", instance.getString("Time#452:5"))}${renderProp("title", instance.getString("Title#452:10"))}${renderProp("description", instance.getString("Description#452:15"))}${renderProp("layout", layout)}${renderProp("state", state)} />`,
  id: "mydevstudio-v2-scheduling-activity-row",
  imports: ['import { SchedulingActivityRow } from "@shared/ui-v2/scheduling-activity-row";'],
  metadata: { nestable: true },
};
