// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2662-2931
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const hoverEffect = instance.getEnum("Hover effect", {
  glow: "glow",
  "glow-and-tilt": "glow-and-tilt",
  none: "none",
  tilt: "tilt",
});

export default {
  example: figma.code`<Card${renderProp("hoverEffect", hoverEffect)} />`,
  id: "mydevstudio-v2-card-hover-effect",
  imports: ['import { Card } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
