// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8347
// source=packages/ui/src/sections/services-and-pricing/features/FeaturesSection.tsx
// component=FeaturesSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout =
  instance.getEnum("Layout", {
    "Product bento": "features-bento",
    Walkthrough: "features-walkthrough",
  }) ?? "features-bento";

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Narrow the archive by topic, year, and organization.",
      featureIcon: "filter",
      id: "features-1",
      imageUrl: "/examples/atlas-interface.svg",
      title: "Filter reports",
      url: "",
    },
    {
      body: "Group related reports into reading lists.",
      featureIcon: "bookmark",
      id: "features-2",
      title: "Save collections",
      url: "",
    },
    {
      body: "Send collaborators a link that keeps your filters.",
      featureIcon: "link",
      id: "features-3",
      title: "Share a view",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Three ways to find and share research.",
    layout,
  },
  renderer: "cards",
  sectionType: "features",
  title: "What Atlas can do",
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
  id: `custom-features-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Features section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-features-section",
  imports: ['import { Features } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
