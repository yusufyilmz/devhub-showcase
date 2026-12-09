// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7403
// source=packages/ui/src/sections/commerce-and-catalogs/menu/MenuSection.tsx
// component=MenuSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "Rotating single-origin beans.",
      id: "menu-1",
      title: "Filter coffee",
      url: "",
      value: "€3",
    },
    {
      body: "A slice with lemon glaze.",
      id: "menu-2",
      title: "Lemon cake",
      url: "",
      value: "€4",
    },
  ],
  options: {
    columns: 3,
    description: "A small menu for the studio’s open day.",
  },
  renderer: "cards",
  sectionType: "menu",
  title: "Workshop café menu",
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
];

const section = {
  ...fixture,
  id: `custom-menu-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<Menu section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-menu-section",
  imports: ['import { Menu } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
