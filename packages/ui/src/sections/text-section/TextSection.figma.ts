// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5445
// source=packages/ui/src/sections/text-section/TextSection.tsx
// component=TextSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "I start by observing how people use the existing service.\n\nTheir workarounds often tell me where a redesign can help.",
      id: "text-1",
      title: "First steps",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "An example of long-form text in a portfolio.",
  },
  renderer: "text",
  sectionType: "text",
  title: "A note on process",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    title: instance.getString("Item 1 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-text-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<TextSection section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-text-section",
  imports: ['import { TextSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
