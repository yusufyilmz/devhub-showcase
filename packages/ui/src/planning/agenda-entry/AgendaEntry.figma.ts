// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13029
// source=packages/ui/src/planning/agenda-entry/AgendaEntry.tsx
// component=AgendaEntry

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  busy: "busy",
  completed: "completed",
  pending: "pending",
  "read-only": "read-only",
  skipped: "skipped",
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}`;

export default {
  example: figma.code`<AgendaEntry${props} time="09:00" title="Design review" />`,
  id: "mydevstudio-scheduling-agenda-entry",
  imports: ['import { AgendaEntry } from "@shared/ui/planning";'],
};
