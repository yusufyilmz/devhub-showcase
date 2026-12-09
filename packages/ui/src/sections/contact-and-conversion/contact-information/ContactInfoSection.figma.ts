// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7552
// source=packages/ui/src/sections/contact-and-conversion/contact-information/ContactInfoSection.tsx
// component=ContactInfoSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "hello@example.com",
      id: "contact-info-1",
      title: "Studio email",
      url: "",
    },
    {
      body: "Barcelona, Spain",
      id: "contact-info-2",
      title: "Location",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Reach the studio on weekdays.",
  },
  renderer: "cards",
  sectionType: "contact-info",
  title: "Contact details",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    title: instance.getString("Item 1 title"),
  },
  {
    ...fixture.items[1],
    body: instance.getString("Item 2 body"),
    title: instance.getString("Item 2 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-contact-info-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<ContactInfo section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-contact-info-section",
  imports: ['import { ContactInfo } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
