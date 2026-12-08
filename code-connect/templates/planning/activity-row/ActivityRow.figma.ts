// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=452-9611
// source=packages/ui/src/planning/activity-row/ActivityRow.tsx
// component=ActivityRow

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", { Compact: "compact", Wide: "wide" });
const completed = instance.getEnum("State", { Completed: true, Pending: false });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("layout", layout)}${renderProp("completed", completed)}`;

export default {
  example: figma.code`<ActivityRow${props} time="13:00" title="Lunch" />`,
  id: "mydevstudio-scheduling-activity-row",
  imports: ['import { ActivityRow } from "@shared/ui/planning";'],
};
