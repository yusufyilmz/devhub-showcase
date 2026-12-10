// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19623
// source=packages/ui-v2/src/navigation/app-sidebar/AppSidebar.tsx
// component=AppSidebar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { expanded: "expanded", icon: "icon" });

export default {
  example: figma.code`<AppSidebar aria-label="Main navigation"${renderProp("state", state)}>{${figma.children("Content")}}</AppSidebar>`,
  id: "mydevstudio-v2-app-sidebar",
  imports: ['import { AppSidebar } from "@shared/ui-v2/app-sidebar";'],
  metadata: { nestable: true },
};
