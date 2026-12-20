// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-12931
// source=public-packages/ui/src/planning/event-calendar/SchedulingDayCell.tsx
// component=SchedulingDayCell

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("presentation", { compact: "compact", full: "full" });
const state = instance.getEnum("state", {
  default: "default",
  outside: "outside",
  selected: "selected",
  today: "today",
});

const count = instance.getBoolean("Show count") ? Number(instance.getString("Count")) : undefined;

const first = presentation === "full" && instance.getBoolean("Show first event");
const second = presentation === "full" && instance.getBoolean("Show second event");
const titles = [first && "firstEventTitle", second && "secondEventTitle"].filter(Boolean);

export default {
  example: figma.code`<SchedulingDayCell${renderProp("date", instance.getString("Date"))}${renderProp("presentation", presentation)}${renderProp("state", state)}${renderProp("moreLabel", instance.getBoolean("Show overflow") ? instance.getString("Overflow") : undefined)}${renderProp("count", presentation === "compact" && Number.isFinite(count) ? count : undefined)}${titles.length ? figma.code` events={[${titles.join(", ")}]}` : ""} onSelect={onSelect} />`,
  id: "mydevstudio-v2-scheduling-day-cell",
  imports: ['import { SchedulingDayCell } from "@mydevstudio/ui/scheduling-day-cell";'],
  metadata: { nestable: true },
};
