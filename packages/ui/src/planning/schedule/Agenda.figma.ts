// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=803-15010
// source=packages/ui/src/planning/schedule/Schedule.tsx
// component=Agenda

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const empty = instance.getEnum("state", { empty: true, populated: false });
const entries = empty ? "[]" : "entries";
const { renderProp } = figma.helpers.react;
const title = instance.getString("Title");
const date = instance.getString("Date");
const props = figma.code`${renderProp("layout", layout)}${renderProp("title", title)}${renderProp("date", date)}`;

export default {
  example: figma.code`<Agenda${props} entries={${entries}} onNewEvent={addEvent} onViewCalendar={openCalendar} />`,
  id: "mydevstudio-agenda",
  imports: ['import { Agenda } from "@shared/ui/planning";'],
};
