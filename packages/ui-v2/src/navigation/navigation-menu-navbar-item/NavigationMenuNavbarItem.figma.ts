// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=969-20677
// source=packages/ui-v2/src/navigation/navigation-menu-navbar-item/NavigationMenuNavbarItem.tsx
// component=NavigationMenuNavbarItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { active: "active", default: "default" });
const showChevron = instance.getBoolean("Show chevron#969:3");

export default {
  example: figma.code`<NavigationMenuNavbarItem${renderProp("label", instance.getString("Label#969:0"))}${renderProp("active", state === "active")}${renderProp("showChevron", showChevron)} value="item" />`,
  id: "mydevstudio-v2-navigation-menu-navbar-item",
  imports: [
    'import { NavigationMenuNavbarItem } from "@shared/ui-v2/navigation-menu-navbar-item";',
  ],
  metadata: { nestable: true },
};
