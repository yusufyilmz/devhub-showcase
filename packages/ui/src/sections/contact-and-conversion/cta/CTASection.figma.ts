// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7171
// source=packages/ui/src/sections/contact-and-conversion/cta/CTASection.tsx
// component=CTASection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Include your timeline and what you need help with.",
      id: "cta-1",
      title: "Send a project brief",
      url: "https://example.com/contact",
    },
  ],
  options: {
    columns: 1,
    description: "Tell me what you’d like to make.",
  },
  renderer: "cards",
  sectionType: "cta",
  title: "Have a project in mind?",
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
  id: `custom-cta-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<CTA section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-cta-section",
  imports: ['import { CTA } from "@shared/ui/sections/contact-and-conversion";'],
  metadata: { nestable: true },
};
