// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8231
// source=packages/ui/src/sections/structure-and-composition/accordion-section/AccordionSection.tsx
// component=AccordionSection

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const expanded = instance.getEnum("Expanded", {
  Closed: "",
  Prototype: "accordion-2",
  Research: "accordion-1",
});
const sectionLabel = instance.findInstance("Section label");
const eyebrow = sectionLabel.type === "INSTANCE" ? sectionLabel.getString("Text") : undefined;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "We interviewed twelve readers about how they find reports.",
      id: "accordion-1",
      title: "Research",
      url: "",
    },
    {
      body: "A clickable prototype let us compare two navigation patterns.",
      id: "accordion-2",
      title: "Prototype",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Expand an entry to see the decisions behind the work.",
  },
  renderer: "accordion",
  sectionType: "accordion",
  title: "Project notes",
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
  id: `custom-accordion-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Accordion section={${JSON.stringify(section, null, 2)}}${renderProp("eyebrow", eyebrow)}${renderProp("defaultExpandedItemId", expanded || undefined)} />`,
  id: "mydevstudio-accordion-section",
  imports: ['import { Accordion } from "@shared/ui/sections/structure-and-composition";'],
  metadata: { nestable: true },
};
