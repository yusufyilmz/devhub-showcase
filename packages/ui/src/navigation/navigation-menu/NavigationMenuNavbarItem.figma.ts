// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=969-20677
// source=packages/ui/src/navigation/navigation-menu/NavigationMenuNavbarItem.tsx
// component=NavigationMenuNavbarItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { active: "active", default: "default" });
const label = instance.getString("Label#969:0");
const showChevron = instance.getBoolean("Show chevron#969:3");

export default {
  example: figma.code`<NavigationMenuNavbarItem${renderProp("label", label)}${renderProp("active", state === "active")}${renderProp("showChevron", showChevron)}${renderProp("value", label)} />`,
  id: "mydevstudio-v2-navigation-menu-navbar-item",
  imports: ['import { NavigationMenuNavbarItem } from "@shared/ui/navigation-menu";'],
  metadata: { nestable: true },
};
