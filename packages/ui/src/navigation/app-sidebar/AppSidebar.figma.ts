// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19623
// source=packages/ui/src/navigation/app-sidebar/AppSidebar.tsx
// component=AppSidebar

import figma from "figma";

const instance = figma.selectedInstance;
const collapsible = instance.getEnum("state", { expanded: undefined, icon: "icon" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<AppSidebar${renderProp("collapsible", collapsible)} />`,
  id: "mydevstudio-app-sidebar",
  imports: ['import { AppSidebar } from "@shared/ui/navigation";'],
};
