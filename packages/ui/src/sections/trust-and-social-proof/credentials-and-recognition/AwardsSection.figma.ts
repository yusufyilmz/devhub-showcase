// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7134
// source=packages/ui/src/sections/trust-and-social-proof/credentials-and-recognition/AwardsSection.tsx
// component=AwardsSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Recognized for the Atlas public research dashboard.",
      id: "awards-1",
      period: "2025",
      title: "Community Design Prize",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Selected recognition for independent work.",
  },
  renderer: "cards",
  sectionType: "awards",
  title: "Awards and recognition",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    period: instance.getString("Item 1 period"),
    title: instance.getString("Item 1 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-awards-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Awards section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-awards-section",
  imports: ['import { Awards } from "@shared/ui/sections/trust-and-social-proof";'],
  metadata: { nestable: true },
};
