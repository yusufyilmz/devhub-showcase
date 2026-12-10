// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-16789
// source=packages/ui-v2/src/planning/event-calendar/EventCalendar.tsx
// component=EventCalendar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const view = instance.getEnum("view", { day: "day", month: "month", week: "week" });

export default {
  example: figma.code`<EventCalendar${renderProp("view", view)} selectedDate={selectedDate} events={events} />`,
  id: "mydevstudio-v2-event-calendar",
  imports: ['import { EventCalendar } from "@shared/ui-v2/event-calendar";'],
  metadata: { nestable: true },
};
