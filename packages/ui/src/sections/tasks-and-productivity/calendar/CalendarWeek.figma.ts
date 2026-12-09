// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-7080
// source=packages/ui/src/sections/tasks-and-productivity/calendar/CalendarWeek.tsx
// component=CalendarWeek

import figma from "figma";

const lines = figma.selectedInstance.findLayers((layer) => layer.type === "TEXT");
const days = [];
for (let index = 0; index + 1 < lines.length; index += 2) {
  const label = lines[index];
  const summary = lines[index + 1];
  if (label.type === "TEXT" && summary.type === "TEXT") {
    days.push({
      id: `day-${index / 2 + 1}`,
      label: label.textContent,
      muted: summary.name === "No events",
      summary: summary.textContent,
    });
  }
}

export default {
  example: figma.code`<CalendarWeek label="Week" days={${JSON.stringify(days, null, 2)}} />`,
  id: "mydevstudio-section-calendar-week",
  imports: ['import { CalendarWeek } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
