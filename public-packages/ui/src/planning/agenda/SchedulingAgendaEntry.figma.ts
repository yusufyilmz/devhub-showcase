// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13029
// source=public-packages/ui/src/planning/agenda/AgendaEntry.tsx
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
  example: figma.code`<SchedulingAgendaEntry${renderProp("time", instance.getString("Time"))}${renderProp("title", instance.getString("Title"))}${instance.getBoolean("Show detail") ? renderProp("detail", instance.getString("Detail")) : figma.code` showDetail={false}`}${instance.getBoolean("Show completion") ? figma.code` onCompletedChange={onCompletedChange}` : figma.code` showCompletion={false}`}${renderProp("state", state)} onOpen={onOpen} />`,
  id: "mydevstudio-v2-scheduling-agenda-entry",
  imports: ['import { SchedulingAgendaEntry } from "@mydevstudio/ui/scheduling-agenda-entry";'],
  metadata: { nestable: true },
};
