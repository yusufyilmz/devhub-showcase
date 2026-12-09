// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2209-4460
// source=packages/ui/src/sections/commerce-and-catalogs/menu/DishRow.tsx
// component=DishRow

import figma from "figma";

const node = figma.selectedInstance;
const props = {
  note: node.getBoolean("Show dietary note") ? node.getString("Dietary note") : undefined,
  price: node.getString("Price"),
  title: node.getString("Dish name"),
};

export default {
  example: figma.code`<DishRow {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-2209-4460",
  imports: ['import { DishRow } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
