// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19943
// source=public-packages/ui/src/navigation/mobile-menu/MobileMenu.tsx
// component=MobileMenu

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { closed: "closed", open: "open" });

export default {
  example: figma.code`<MobileMenu label="Open menu" onOpenChange={() => {}}${renderProp("open", state === "open")}>${state === "open" ? figma.properties.children(["Menu items"]) : ""}</MobileMenu>`,
  id: "mydevstudio-v2-mobile-menu",
  imports: ['import { MobileMenu } from "@mydevstudio/ui/mobile-menu";'],
  metadata: { nestable: true },
};
