// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=803-15010
// source=public-packages/ui/src/planning/agenda/Agenda.tsx
// component=Agenda

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const state = instance.getEnum("state", { empty: "empty", populated: "populated" });

export default {
  example: figma.code`<Agenda${renderProp("layout", layout)}${renderProp("title", instance.getString("Title"))}${renderProp("date", instance.getString("Date"))} entries={${state === "empty" ? "[]" : "entries"}} onNewEvent={onNewEvent} onOpenEntry={onOpenEntry} onToggleEntry={onToggleEntry} onViewCalendar={onViewCalendar} />`,
  id: "mydevstudio-v2-agenda",
  imports: ['import { Agenda } from "@mydevstudio/ui/agenda";'],
  metadata: { nestable: true },
};
