// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1018-6127
// source=packages/ui/src/sections/events-and-booking/event-schedule/EventScheduleSection.tsx
// component=EventScheduleSection

import figma from "figma";

import { text } from "../../../../scripts/code-connect/shadcn/layers";

const node = figma.selectedInstance;
const selected = node.getEnum("Day", { "1": "day-1", "2": "day-2" });
const programs = [
  [
    ["09:30", "Doors and coffee", "", "Foyer"],
    ["10:00", "Streets as shared rooms", "Dr. Selin Ata", "Main hall"],
    ["11:15", "Repairable by design", "Marco Reyes", "Main hall"],
    [
      "13:30",
      "Workshop: mapping a bench for an accessible public space",
      "Open Lab",
      "Room change · Studio B (previously Room 2)",
    ],
    ["16:00", "What we got wrong", "Panel", "Main hall"],
  ],
  [
    ["09:30", "Fieldwork briefing", "", "Foyer"],
    ["10:00", "Field methods for public space", "Fieldwork group", "Studio B"],
    ["11:30", "Mapping the street after a flood", "Community roundtable", "Main hall"],
    ["13:30", "Workshop: turn a field observation into a street map", "Mapping studio", "Studio B"],
    ["15:00", "Open review and closing conversation", "Roundtable", "Main hall"],
  ],
];
const props = {
  days: programs.map((program, index) => {
    const id = `day-${index + 1}`;
    const content = (value: string) =>
      selected === id && value ? text(node, value, value) : value;
    return {
      description: index === 1 ? content("Illustrative fieldwork program") : undefined,
      entries: program.map(([time, title, attribution, location], i) => ({
        attribution: content(attribution),
        id: `session-${i + 1}`,
        location: content(location),
        time: content(time),
        title: content(title),
      })),
      id,
      label: text(node, `Day ${index + 1}`),
    };
  }),
  daysLabel: "Schedule day",
  emptyLabel: "No sessions.",
  initialDayId: selected,
  title: text(node, "Agenda"),
};

export default {
  example: figma.code`<Schedule {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-1018-6127",
  imports: ['import { Schedule } from "@shared/ui/sections/events-and-booking";'],
  metadata: { nestable: true },
};
