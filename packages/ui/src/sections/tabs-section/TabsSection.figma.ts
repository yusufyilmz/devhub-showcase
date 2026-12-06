// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8295
// source=packages/ui/src/sections/tabs-section/TabsSection.tsx
// component=TabsSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Make public research easier to find.",
      id: "tabs-1",
      title: "Brief",
      url: "",
    },
    {
      body: "Test filter patterns with librarians.",
      id: "tabs-2",
      title: "Process",
      url: "",
    },
    {
      body: "Publish a searchable catalog with shared reading lists.",
      id: "tabs-3",
      title: "Outcome",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Switch between the brief, process, and outcome.",
  },
  renderer: "tabs",
  sectionType: "tabs",
  title: "Project overview",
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
    title: instance.getString("Item 2 title"),
  },
  {
    ...fixture.items[2],
    title: instance.getString("Item 3 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-tabs-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<TabsSection section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-tabs-section",
  imports: ['import { TabsSection } from "@shared/ui/sections";'],
  metadata: { nestable: true },
};
