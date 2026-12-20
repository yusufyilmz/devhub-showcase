// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19623
// source=public-packages/ui/src/navigation/sidebar/Sidebar.tsx
// component=Sidebar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { expanded: "expanded", icon: "icon" });

export default {
  example: figma.code`<Sidebar aria-label="Main navigation"${renderProp("state", state)}>${figma.properties.children(["Content"])}</Sidebar>`,
  id: "mydevstudio-v2-app-sidebar",
  imports: ['import { Sidebar } from "@mydevstudio/ui/sidebar";'],
  metadata: { nestable: true },
};
