// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5713
// source=public-packages/ui/src/layout/paper/Paper.tsx
// component=Paper

import figma from "figma";

import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const borderRadius = instance.getEnum("borderRadius", { lg: "lg", xl: "xl" });
const surface = instance.getEnum("surface", {
  default: "default",
  enhanced: "enhanced",
  glass: "glass",
});
const highlight = instance.getEnum("highlight", { false: "false", true: "true" });
const showTitle = instance.getBoolean("Show title");
const showAccent = instance.getBoolean("Show accent");
const title = instance.getString("Title");
const content = renderLayers(slotLayers(instance, "Content"));

export default {
  example: figma.code`<Paper${renderProp("borderRadius", borderRadius)}${renderProp("enhancedSurface", surface === "enhanced" || undefined)}${renderProp("glass", surface === "glass" || undefined)}${renderProp("highlight", highlight === "true" || undefined)}${renderProp("showTitle", showTitle)}${renderProp("showAccent", showAccent)}${renderProp("title", title)}>${content}</Paper>`,
  id: "mydevstudio-v2-paper",
  imports: ['import { Paper } from "@mydevstudio/ui/paper";'],
  metadata: { nestable: true },
};
