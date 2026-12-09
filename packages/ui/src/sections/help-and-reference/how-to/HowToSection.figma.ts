// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7854
// source=packages/ui/src/sections/help-and-reference/how-to/HowToSection.tsx
// component=HowToSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Describe who will use the service and when.",
      id: "how-to-1",
      title: "Name the audience",
      url: "",
    },
    {
      body: "Bring one example that works and one that falls short.",
      id: "how-to-2",
      title: "Gather examples",
      url: "",
    },
    {
      body: "Pick something you can observe after launch.",
      id: "how-to-3",
      title: "Write a success measure",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Three steps before the first workshop.",
  },
  renderer: "steps",
  sectionType: "how-to",
  title: "How to prepare a design brief",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-how-to-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<HowTo section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-how-to-section",
  imports: ['import { HowTo } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
