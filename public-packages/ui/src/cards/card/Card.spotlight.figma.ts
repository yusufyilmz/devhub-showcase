// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2651-2277
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const spotlight = instance.getEnum("spotlight", {
  accent: "accent",
  none: "none",
  primary: "primary",
});

export default {
  example: figma.code`<Card${renderProp("spotlight", spotlight)} />`,
  id: "mydevstudio-v2-card-spotlight",
  imports: ['import { Card } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
