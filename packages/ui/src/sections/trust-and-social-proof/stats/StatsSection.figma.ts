// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-8576
// source=packages/ui/src/sections/trust-and-social-proof/stats/StatsSection.tsx
// component=StatsSection

import figma from "figma";

const instance = figma.selectedInstance;
const layout =
  instance.getEnum("Layout", {
    "Metric index": "stats-metric-index",
    "Summary band": "stats-summary-band",
  }) ?? "stats-metric-index";

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Across all collections.",
      id: "stats-1",
      title: "Reports indexed",
      url: "",
      value: "240",
    },
    {
      body: "Across three cities.",
      id: "stats-2",
      title: "Contributing libraries",
      url: "",
      value: "12",
    },
    {
      body: "From education to transport.",
      id: "stats-3",
      title: "Topics",
      url: "",
      value: "18",
    },
  ],
  options: {
    columns: 3,
    description: "Illustrative metrics for the research archive.",
  },
  renderer: "cards",
  sectionType: "stats",
  title: "Atlas in numbers",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    body: instance.getString("Item 1 body"),
    title: instance.getString("Item 1 title"),
    value: instance.getString("Item 1 value"),
  },
  {
    ...fixture.items[1],
    body: instance.getString("Item 2 body"),
    title: instance.getString("Item 2 title"),
    value: instance.getString("Item 2 value"),
  },
  {
    ...fixture.items[2],
    body: instance.getString("Item 3 body"),
    title: instance.getString("Item 3 title"),
    value: instance.getString("Item 3 value"),
  },
];

const section = {
  ...fixture,
  id: `custom-stats-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description"), layout },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Stats section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-stats-section",
  imports: ['import { Stats } from "@shared/ui/sections/trust-and-social-proof";'],
  metadata: { nestable: true },
};
