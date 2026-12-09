// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5352
// source=packages/ui/src/sections/structure-and-composition/heading/HeadingSection.tsx
// component=HeadingSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [],
  options: {
    alignment: "left",
    columns: 3,
    description: "Research tools, identities, and editorial experiments.",
  },
  renderer: "list",
  sectionType: "heading",
  title: "Selected work, 2024–2026",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-heading-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Heading section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-heading-section",
  imports: ['import { Heading } from "@shared/ui/sections/structure-and-composition";'],
  metadata: { nestable: true },
};
