// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7793
// source=packages/ui/src/sections/tasks-and-productivity/dashboard-summary/DashboardSection.tsx
// component=DashboardSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Across all public collections.",
      id: "dashboard-1",
      period: "June 2026",
      title: "Reports indexed",
      url: "",
      value: "240",
    },
    {
      body: "Participating libraries across three cities.",
      id: "dashboard-2",
      period: "June 2026",
      title: "Library partners",
      url: "",
      value: "12",
    },
    {
      body: "New subjects with curated reading lists.",
      id: "dashboard-3",
      period: "June 2026",
      title: "Topics covered",
      url: "",
      value: "18",
    },
  ],
  options: {
    columns: 3,
    description: "Key figures from the latest archive release.",
  },
  renderer: "list",
  sectionType: "dashboard",
  title: "Atlas project dashboard",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    period: instance.getString("Item 1 period"),
    title: instance.getString("Item 1 title"),
  },
  {
    ...fixture.items[1],
    body: instance.getString("Item 2 body"),
    period: instance.getString("Item 2 period"),
    title: instance.getString("Item 2 title"),
  },
  {
    ...fixture.items[2],
    body: instance.getString("Item 3 body"),
    period: instance.getString("Item 3 period"),
    title: instance.getString("Item 3 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-dashboard-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Dashboard section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-dashboard-section",
  imports: ['import { Dashboard } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
