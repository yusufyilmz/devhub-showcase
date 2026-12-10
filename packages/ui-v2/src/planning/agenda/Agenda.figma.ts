// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=803-15010
// source=packages/ui-v2/src/planning/agenda/Agenda.tsx
// component=Agenda

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { empty: "empty", populated: "populated" });

export default {
  example: figma.code`<Agenda${renderProp("title", instance.getString("Title#803:0"))}${renderProp("date", instance.getString("Date#803:5"))} entries={${state === "empty" ? "[]" : "entries"}} />`,
  id: "mydevstudio-v2-agenda",
  imports: ['import { Agenda } from "@shared/ui-v2/agenda";'],
  metadata: { nestable: true },
};
