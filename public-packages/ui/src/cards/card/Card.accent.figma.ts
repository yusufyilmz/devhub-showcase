// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=135-597
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const position = instance.getEnum("position", {
  bottom: "bottom",
  left: "left",
  off: "off",
  right: "right",
  top: "top",
});

export default {
  example: figma.code`<Card${renderProp("accent", position)} />`,
  id: "mydevstudio-v2-card-accent",
  imports: ['import { Card } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
