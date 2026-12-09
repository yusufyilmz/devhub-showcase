// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2354-5198
// source=packages/ui/src/sections/contact-and-conversion/contact-information/ContactVisitLayout.tsx
// component=ContactLocationHours

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("SectionHeading");
const showMap = instance.getBoolean("Show map");
const showDirections = instance.getBoolean("Show directions action");
const showHours = instance.getBoolean("Show opening hours");
const timeZoneLabel = instance.getString("Time zone");
const address = {
  body: instance.getString("Address"),
  details: [
    instance.getBoolean("Show directions note") ? instance.getString("Directions note") : "",
    instance.getBoolean("Show hours note") ? instance.getString("Hours note") : "",
  ],
  id: "address",
  title: instance.getString("Location name"),
  url: "",
  value: "Barcelona, Spain",
};

const schedule = [
  ["Monday", "Closed"],
  ["Tuesday", "12:00–22:00"],
  ["Wednesday", "12:00–22:00"],
  ["Thursday", "12:00–22:00"],
  ["Friday", "12:00–23:00"],
  ["Saturday", "12:00–23:00"],
  ["Sunday", "12:00–21:00"],
];

const hours = showHours
  ? schedule.map(([title, body]) => {
      const row = instance.findInstance(title);
      return {
        body: (row?.type === "INSTANCE" && row.getString("Hours")) || body,
        id: title.toLowerCase(),
        title: (row?.type === "INSTANCE" && row.getString("Day")) || title,
        url: "",
      };
    })
  : [];

// The same component adapts to both Figma viewports at runtime.
const section = {
  id: `custom-contact-location-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items: [address, ...hours],
  options: {
    actionUrl: showDirections ? "https://example.com/directions" : undefined,
    description:
      heading?.type === "INSTANCE" && heading.getBoolean("Show description")
        ? heading.getString("description")
        : undefined,
    latitude: showMap ? 41.3874 : undefined,
    layout: "contact-location-hours",
    longitude: showMap ? 2.1686 : undefined,
  },
  renderer: "list",
  sectionType: "contact-info",
  title: (heading?.type === "INSTANCE" && heading.getString("title")) || "Come and find us",
  visible: true,
};

export default {
  example: figma.code`<ContactLocationHours section={${JSON.stringify(section, null, 2)}} timeZoneLabel={${JSON.stringify(timeZoneLabel)}} />`,
  id: "mydevstudio-contact-location-hours",
  imports: ['import { ContactLocationHours } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
