// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8295
// source=packages/ui/src/sections/structure-and-composition/tabbed-section/TabsSection.tsx
// component=TabsSection

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const selected = instance.getEnum("Selected", {
  Brief: "tabs-1",
  Outcome: "tabs-3",
  Process: "tabs-2",
});
const sectionLabel = instance.findInstance("Section label");
const eyebrow = sectionLabel.type === "INSTANCE" ? sectionLabel.getString("Text") : undefined;
const artwork = "/examples/atlas-interface.svg";

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Make public research easier to find.",
      id: "tabs-1",
      imageUrl: artwork,
      period: "The brief",
      title: "Brief",
      url: "",
    },
    {
      body: "Test filter patterns with librarians.",
      id: "tabs-2",
      imageUrl: artwork,
      period: "Design process",
      title: "Process",
      url: "",
    },
    {
      body: "Publish a searchable catalog with shared reading lists.",
      id: "tabs-3",
      imageUrl: artwork,
      period: "The outcome",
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
    body: instance.getString("Item 2 body"),
    title: instance.getString("Item 2 title"),
  },
  {
    ...fixture.items[2],
    body: instance.getString("Item 3 body"),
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
  example: figma.code`<Tabs section={${JSON.stringify(section, null, 2)}}${renderProp("eyebrow", eyebrow)}${renderProp("defaultSelectedItemId", selected)} />`,
  id: "mydevstudio-tabs-section",
  imports: ['import { Tabs } from "@shared/ui/sections/structure-and-composition";'],
  metadata: { nestable: true },
};
