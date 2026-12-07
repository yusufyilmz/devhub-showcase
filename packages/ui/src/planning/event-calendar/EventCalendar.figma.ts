// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-16789
// source=packages/ui/src/planning/event-calendar/EventCalendar.tsx
// component=EventCalendar

import figma from "figma";

const instance = figma.selectedInstance;
const view = instance.getEnum("view", { day: "day", month: "month", week: "week" });
const layout = instance.getEnum("layout", { compact: "compact", wide: "wide" });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("view", view)}${renderProp("layout", layout)}`;

export default {
  example: figma.code`<EventCalendar${props} selectedDate="2026-12-09" />`,
  id: "mydevstudio-event-calendar",
  imports: ['import { EventCalendar } from "@shared/ui/planning";'],
};
