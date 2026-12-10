// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2656-2713
// source=packages/ui-v2/src/cards/card-tools/CardTools.tsx
// component=CardTools

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  hover: "hover",
  rest: "rest",
});

export default {
  example: figma.code`<CardTools${renderProp("state", state)} title=${instance.getString("Title")} description=${instance.getString("Description")} tools={[]} />`,
  id: "mydevstudio-v2-card-tools",
  imports: ['import { CardTools } from "@shared/ui-v2/card-tools";'],
  metadata: { nestable: true },
};
