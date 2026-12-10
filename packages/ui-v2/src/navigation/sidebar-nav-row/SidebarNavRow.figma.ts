// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19166
// source=packages/ui-v2/src/navigation/sidebar-nav-row/SidebarNavRow.tsx
// component=SidebarNavRow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const label = instance.getString("Label#951:7");
const state = instance.getEnum("state", {
  active: "active",
  collapsed: "collapsed",
  default: "default",
  focus: "focus",
  hover: "hover",
  open: "open",
});

export default {
  example: figma.code`<SidebarNavRow href="#" icon={${figma.children("Icon")}}${renderProp("label", label)}${renderProp("active", state === "active")}${renderProp("collapsed", state === "collapsed")}${renderProp("showChevron", state === "open")} />`,
  id: "mydevstudio-v2-sidebar-nav-row",
  imports: ['import { SidebarNavRow } from "@shared/ui-v2/sidebar-nav-row";'],
  metadata: { nestable: true },
};
