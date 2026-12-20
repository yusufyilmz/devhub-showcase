// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19166
// source=public-packages/ui/src/navigation/sidebar/SidebarNavRow.tsx
// component=SidebarNavRow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const label = instance.getString("Label");
const state = instance.getEnum("state", {
  active: "active",
  collapsed: "collapsed",
  default: "default",
  focus: "focus",
  hover: "hover",
  open: "open",
});

const icon = instance.getInstanceSwap("Icon");
const endIcon = instance.getBoolean("Show end icon")
  ? instance.getInstanceSwap("End icon")
  : undefined;

export default {
  example: figma.code`<SidebarNavRow href="#"${icon?.type === "INSTANCE" && icon.hasCodeConnect() ? figma.code` icon={${icon.executeTemplate().example}}` : ""}${endIcon?.type === "INSTANCE" && endIcon.hasCodeConnect() ? figma.code` endIcon={${endIcon.executeTemplate().example}}` : ""}${renderProp("label", label)}${renderProp("active", state === "active")}${renderProp("collapsed", state === "collapsed")}${renderProp("showChevron", state === "open")} />`,
  id: "mydevstudio-v2-sidebar-nav-row",
  imports: ['import { SidebarNavRow } from "@mydevstudio/ui/sidebar";'],
  metadata: { nestable: true },
};
