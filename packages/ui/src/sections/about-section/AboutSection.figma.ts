// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5272
// source=packages/ui/src/sections/about-section/AboutSection.tsx
// component=AboutSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "I start with interviews and test prototypes with the people who will use them.",
      id: "about-1",
      title: "How I work",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "I’m Alex, an independent designer working on public-interest projects.",
    layout: "about-editorial",
  },
  renderer: "cards",
  sectionType: "about",
  title: "About my practice",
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
  id: `custom-about-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<AboutSection section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-about-section",
  imports: ['import { AboutSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
