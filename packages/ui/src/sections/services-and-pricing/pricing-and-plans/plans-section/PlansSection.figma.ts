// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7211
// source=packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlansSection.tsx
// component=PlansSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A focused session for up to six people.",
      details: ["Briefing call", "Three-hour workshop", "Action notes"],
      id: "plans-1",
      title: "Half-day",
      url: "",
      value: "3 hours",
    },
    {
      body: "A facilitated workshop and written recap.",
      details: ["Briefing call", "Six-hour workshop", "Written recap"],
      id: "plans-2",
      title: "Full-day",
      url: "",
      value: "6 hours",
    },
  ],
  options: {
    columns: 3,
    description: "Choose a format that fits the size of your team.",
  },
  renderer: "cards",
  sectionType: "plans",
  title: "Workshop plans",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    title: instance.getString("Item 1 title"),
    value: instance.getString("Item 1 value"),
  },
  {
    ...fixture.items[1],
    title: instance.getString("Item 2 title"),
    value: instance.getString("Item 2 value"),
  },
];

const layout = instance.getEnum("Layout", {
  "Comparison table": "pricing-comparison",
  "Workshop cards": undefined,
});

const section = {
  ...fixture,
  id: `custom-plans-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description"), layout },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Plans section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-plans-section",
  imports: ['import { Plans } from "@shared/ui/sections/services-and-pricing";'],
  metadata: { nestable: true },
};
