// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7883
// source=packages/ui/src/sections/commerce-and-catalogs/property-listings/PropertySection.tsx
// component=PropertySection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Daylight, a communal table, and room for eight participants.",
      id: "property-1",
      imageUrl: "/examples/form-study.svg",
      title: "Shared studio, Eixample",
      url: "",
      value: "45 m²",
    },
  ],
  options: {
    columns: 1,
    description: "A fictional listing for a small creative studio.",
  },
  renderer: "cards",
  sectionType: "property",
  title: "Workshop space",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-property-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Property section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-property-section",
  imports: ['import { Property } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
