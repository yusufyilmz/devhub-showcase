// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2656-2568
// source=packages/ui-v2/src/cards/card-content/CardContent.tsx
// component=CardContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const treatment = instance.getEnum("treatment", {
  "default-empty": "default-empty",
  "default-media": "default-media",
  gradient: "gradient",
  minimal: "minimal",
  solid: "solid",
});

export default {
  example: figma.code`<CardContent${renderProp("treatment", treatment)} />`,
  id: "mydevstudio-v2-card-content",
  imports: ['import { CardContent } from "@shared/ui-v2/card-content";'],
  metadata: { nestable: true },
};
