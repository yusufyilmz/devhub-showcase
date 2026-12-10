// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-12914
// source=packages/ui-v2/src/planning/scheduling-event/SchedulingEvent.tsx
// component=SchedulingEvent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("presentation", { block: "block", chip: "chip" });
const state = instance.getEnum("state", { default: "default", focus: "focus" });

export default {
  example: figma.code`<SchedulingEvent${renderProp("title", instance.getString("Title#795:70"))}${renderProp("time", instance.getBoolean("Show time#795:80") ? instance.getString("Time#795:75") : undefined)}${renderProp("context", instance.getBoolean("Show context#795:90") ? instance.getString("Context#795:85") : undefined)}${renderProp("presentation", presentation)}${renderProp("state", state)} />`,
  id: "mydevstudio-v2-scheduling-event",
  imports: ['import { SchedulingEvent } from "@shared/ui-v2/scheduling-event";'],
  metadata: { nestable: true },
};
