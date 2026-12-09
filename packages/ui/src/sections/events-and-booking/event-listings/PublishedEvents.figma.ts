// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1021-4199
// source=packages/ui/src/sections/events-and-booking/event-listings/EventListingsSection.tsx
// component=EventListingsSection

import figma from "figma";

import { text } from "../../../../scripts/code-connect/shadcn/layers";

const node = figma.selectedInstance;
const heading = node.findInstance("Section heading");
const rows = [
  ["Thu 10", "Seasonal supper", "19:30 · Olive Kitchen"],
  ["Sat 12", "Market morning", "10:00 · Mercat de Sant Antoni"],
  ["Tue 15", "Winter menu tasting", "20:00 · Olive Kitchen"],
];
const props = {
  description:
    heading.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : undefined,
  emptyLabel: "No published events.",
  events: rows.map(([date, title, details], i) => ({
    date: text(node, date),
    id: `event-${i + 1}`,
    location: text(node, details),
    title: text(node, title),
  })),
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : undefined,
  title: heading.type === "INSTANCE" ? heading.getString("title") : "",
};

export default {
  example: figma.code`<PublishedEvents {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-1021-4199",
  imports: ['import { PublishedEvents } from "@shared/ui/sections/events-and-booking";'],
  metadata: { nestable: true },
};
