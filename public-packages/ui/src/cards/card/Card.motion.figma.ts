// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2662-3018
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const motion = instance.getEnum("Animation", {
  entrance: "entrance",
  "fade-in": "fade-in",
  float: "float",
  none: "none",
  pulse: "pulse",
});

export default {
  example: figma.code`<Card${renderProp("motion", motion)} />`,
  id: "mydevstudio-v2-card-motion",
  imports: ['import { Card } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
