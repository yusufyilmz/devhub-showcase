// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2651-2271
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const backdrop = instance.getEnum("backdrop", {
  accent: "accent",
  none: "none",
});

export default {
  example: figma.code`<Card${renderProp("backdrop", backdrop)} />`,
  id: "mydevstudio-v2-card-backdrop",
  imports: ['import { Card } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
