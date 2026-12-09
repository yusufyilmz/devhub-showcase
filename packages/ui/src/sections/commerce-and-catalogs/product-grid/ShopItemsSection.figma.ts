// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-7372
// source=packages/ui/src/sections/commerce-and-catalogs/product-grid/ShopItemsSection.tsx
// component=ShopItemsSection

import figma from "figma";

const instance = figma.selectedInstance;

// Example data comes from the matching repository section fixture.
const fixture = {
  items: [
    {
      body: "A poster series about finding patterns in noise.",
      id: "shop-items-1",
      imageUrl: "/examples/signal-cover.svg",
      title: "Signal poster",
      url: "",
      value: "€22",
    },
    {
      body: "Experiments in shape, rhythm, and balance.",
      id: "shop-items-2",
      imageUrl: "/examples/form-study.svg",
      title: "Form study postcard",
      url: "",
      value: "€5",
    },
  ],
  options: {
    columns: 3,
    description: "A small selection of printed work.",
  },
  renderer: "cards",
  sectionType: "shop-items",
  title: "Studio shop",
  visible: true,
};

const section = {
  ...fixture,
  id: `custom-shop-items-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  options: { ...fixture.options, description: instance.getString("Section description") },
  title: instance.getString("Section title"),
};

export default {
  example: figma.code`<ShopItems section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-shop-items-section",
  imports: ['import { ShopItems } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
