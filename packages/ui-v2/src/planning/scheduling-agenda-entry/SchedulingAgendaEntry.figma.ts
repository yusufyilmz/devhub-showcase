// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13029
// source=packages/ui-v2/src/planning/scheduling-agenda-entry/SchedulingAgendaEntry.tsx
// component=SchedulingAgendaEntry

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  busy: "busy",
  completed: "completed",
  focus: "focus",
  pending: "pending",
  "read-only": "read-only",
  skipped: "skipped",
});

export default {
  example: figma.code`<SchedulingAgendaEntry${renderProp("time", instance.getString("Time#795:192"))}${renderProp("title", instance.getString("Title#795:171"))}${renderProp("detail", instance.getString("Detail#795:178"))}${renderProp("showDetail", instance.getBoolean("Show detail#795:185"))}${renderProp("showCompletion", instance.getBoolean("Show completion#795:164"))}${renderProp("state", state)} />`,
  id: "mydevstudio-v2-scheduling-agenda-entry",
  imports: ['import { SchedulingAgendaEntry } from "@shared/ui-v2/scheduling-agenda-entry";'],
  metadata: { nestable: true },
};
