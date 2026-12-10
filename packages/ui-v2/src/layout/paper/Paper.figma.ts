// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5713
// source=packages/ui-v2/src/layout/paper/Paper.tsx
// component=Paper

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const borderRadius = instance.getEnum("borderRadius", { lg: "lg", xl: "xl" });
const showTitle = instance.getBoolean("Showtitle#1586:3");
const title = instance.getString("Title#248:6");

export default {
  example: figma.code`<Paper${renderProp("borderRadius", borderRadius)}${renderProp("showTitle", showTitle)}${renderProp("title", title)} />`,
  id: "mydevstudio-v2-paper",
  imports: ['import { Paper } from "@shared/ui-v2/paper";'],
  metadata: { nestable: true },
};
