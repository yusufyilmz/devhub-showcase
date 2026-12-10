// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2671-4837
// source=packages/ui-v2/src/overlays/tooltip/Tooltip.tsx
// component=TooltipContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const side =
  instance.getEnum("side", {
    bottom: "bottom",
    left: "left",
    right: "right",
    top: "top",
  }) ?? "top";
const label = instance.getString("Label#2671:1");

export default {
  example: figma.code`<TooltipContent${renderProp("side", side)}>${label}</TooltipContent>`,
  id: "mydevstudio-v2-tooltip",
  imports: ['import { TooltipContent } from "@shared/ui-v2/tooltip";'],
  metadata: { nestable: true },
};
