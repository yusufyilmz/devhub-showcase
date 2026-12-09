// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7713
// source=packages/ui/src/sections/events-and-booking/booking-link/CalendarLinkSection.tsx
// component=CalendarLinkSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Weekdays, 10:00–16:00 CET.",
      id: "calendar-link-1",
      title: "View available times",
      url: "https://example.com/book",
    },
  ],
  options: {
    columns: 3,
    description: "Choose a time for a 20-minute introductory call.",
  },
  renderer: "cards",
  sectionType: "calendar-link",
  title: "Book an introduction",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    title: instance.getString("Item 1 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-calendar-link-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<CalendarLink section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-calendar-link-section",
  imports: ['import { CalendarLink } from "@shared/ui/sections/events-and-booking";'],
  metadata: { nestable: true },
};
