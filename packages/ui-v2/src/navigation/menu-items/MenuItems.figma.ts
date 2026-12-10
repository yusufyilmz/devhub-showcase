// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19892
// source=packages/ui-v2/src/navigation/menu-items/MenuItems.tsx
// component=MenuItems

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { horizontal: "horizontal", vertical: "vertical" });

export default {
  example: figma.code`<MenuItems aria-label="Portfolio sections"${renderProp("layout", layout)} items={[{ label: "About", href: "#about", active: true }]} />`,
  id: "mydevstudio-v2-menu-items",
  imports: ['import { MenuItems } from "@shared/ui-v2/menu-items";'],
  metadata: { nestable: true },
};
