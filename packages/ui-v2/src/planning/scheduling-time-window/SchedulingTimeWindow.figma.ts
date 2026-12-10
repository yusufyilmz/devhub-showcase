// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13157
// source=packages/ui-v2/src/planning/scheduling-time-window/SchedulingTimeWindow.tsx
// component=SchedulingTimeWindow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { default: "default", invalid: "invalid" });

export default {
  example: figma.code`<SchedulingTimeWindow${renderProp("state", state)} />`,
  id: "mydevstudio-v2-scheduling-time-window",
  imports: ['import { SchedulingTimeWindow } from "@shared/ui-v2/scheduling-time-window";'],
  metadata: { nestable: true },
};
