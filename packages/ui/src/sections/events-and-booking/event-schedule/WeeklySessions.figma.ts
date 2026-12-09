// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-9753
// source=packages/ui/src/sections/events-and-booking/event-schedule/EventScheduleSection.tsx
// component=EventScheduleSection

import figma from "figma";

import { text } from "../../../../scripts/code-connect/shadcn/layers";

const node = figma.selectedInstance;
const rows = [
  ["MON", "07:00", "Foundation · small group", "2 places"],
  ["TUE", "18:30", "Engine · studio", "Full"],
  ["THU", "07:00", "Return · one to one", "1 place"],
  ["SAT", "10:00", "Open gym, coached", "Open"],
];
const props = {
  emptyLabel: "No sessions.",
  hideColumnLabels: true,
  labels: { availability: "Availability", day: "Day", session: "Session", time: "Time" },

  note: text(node, "Times are examples. Booking opens your own service."),
  sessions: rows.map(([day, time, title, availability], index) => ({
    availability: text(node, availability),
    day: text(node, day),
    id: `session-${index + 1}`,
    time: text(node, time),
    title: text(node, title),
  })),
  title: text(node, "THIS WEEK"),
};

export default {
  example: figma.code`<WeeklySessions {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-1022-9753",
  imports: ['import { WeeklySessions } from "@shared/ui/sections/events-and-booking";'],
  metadata: { nestable: true },
};
