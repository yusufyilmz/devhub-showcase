// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7061
// source=packages/ui/src/sections/trust-and-social-proof/clients/ClientsSection.tsx
// component=ClientsSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A dashboard that makes research easier to navigate.",
      id: "clients-1",
      imageUrl: "/examples/atlas-interface.svg",
      title: "Atlas interface",
      url: "",
    },
    {
      body: "A visual identity for a neighborhood arts festival.",
      id: "clients-2",
      imageUrl: "/examples/orbit-brand.svg",
      title: "Orbit identity",
      url: "",
    },
  ],
  options: {
    columns: 3,
    description: "Organizations represented by example work.",
  },
  renderer: "gallery",
  sectionType: "clients",
  title: "Selected clients",
  visible: true,
};

const items = [
  {
    ...fixture.items[0],
    title: instance.getString("Item 1 title"),
  },
  {
    ...fixture.items[1],
    title: instance.getString("Item 2 title"),
  },
];

const section = {
  ...fixture,
  id: `custom-clients-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Clients section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-clients-section",
  imports: ['import { Clients } from "@shared/ui/sections/trust-and-social-proof";'],
  metadata: { nestable: true },
};
