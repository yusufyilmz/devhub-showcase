// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5713
// source=packages/ui/src/layout/paper/Paper.tsx
// component=Paper

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const borderRadius = instance.getEnum("borderRadius", { lg: "lg", xl: "xl" });
const surface = instance.getEnum("surface", {
  default: "default",
  enhanced: "enhanced",
  glass: "glass",
});
const highlight = instance.getEnum("highlight", { false: "false", true: "true" });
const showTitle = instance.getBoolean("Show title#1586:3");
const showAccent = instance.getBoolean("Show accent#3396:74");
const title = instance.getString("Title#248:6");
const content = instance.getSlot("Content#248:9");

export default {
  example: figma.code`<Paper${renderProp("borderRadius", borderRadius)}${renderProp("enhancedSurface", surface === "enhanced" || undefined)}${renderProp("glass", surface === "glass" || undefined)}${renderProp("highlight", highlight === "true" || undefined)}${renderProp("showTitle", showTitle)}${renderProp("showAccent", showAccent)}${renderProp("title", title)}>${content}</Paper>`,
  id: "mydevstudio-v2-paper",
  imports: ['import { Paper } from "@shared/ui/paper";'],
  metadata: { nestable: true },
};
