// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-12914
// source=public-packages/ui/src/planning/event-calendar/SchedulingEvent.tsx
// component=SchedulingEvent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("presentation", { block: "block", chip: "chip" });
const state = instance.getEnum("state", { default: "default", focus: "focus" });

export default {
  example: figma.code`<SchedulingEvent${renderProp("title", instance.getString("Title"))}${renderProp("time", instance.getBoolean("Show time") ? instance.getString("Time") : undefined)}${renderProp("context", instance.getBoolean("Show context") ? instance.getString("Context") : undefined)}${renderProp("presentation", presentation)}${renderProp("state", state)} onSelect={onSelect} />`,
  id: "mydevstudio-v2-scheduling-event",
  imports: ['import { SchedulingEvent } from "@mydevstudio/ui/scheduling-event";'],
  metadata: { nestable: true },
};
