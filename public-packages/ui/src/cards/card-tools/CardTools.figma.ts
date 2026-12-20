// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2656-2713
// source=public-packages/ui/src/cards/card-tools/CardTools.tsx
// component=CardTools

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  hover: "hover",
  rest: "rest",
});

export default {
  example: figma.code`<CardTools${renderProp("state", state)}${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))} tools={[]} />`,
  id: "mydevstudio-v2-card-tools",
  imports: ['import { CardTools } from "@mydevstudio/ui/card-tools";'],
  metadata: { nestable: true },
};
