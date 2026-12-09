// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-5518
// source=packages/ui/src/sections/help-and-reference/legal-text/LegalTextSection.tsx
// component=LegalTextSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Contact the studio for written permission before reproducing or redistributing these illustrations.",
      id: "legal-text-1",
      title: "Permission",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Permissions for reproducing and sharing studio artwork.",
  },
  renderer: "text",
  sectionType: "legal-text",
  title: "Image usage",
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
  id: `custom-legal-text-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<LegalText section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-legal-text-section",
  imports: ['import { LegalText } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
