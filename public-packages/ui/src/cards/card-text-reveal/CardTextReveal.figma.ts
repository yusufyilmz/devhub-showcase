// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2656-2698
// source=public-packages/ui/src/cards/card-text-reveal/CardTextReveal.tsx
// component=CardTextReveal

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  closed: "closed",
  open: "open",
});

export default {
  example: figma.code`<CardTextReveal${renderProp("state", state)} title="Heading">{/* Revealed text */}</CardTextReveal>`,
  id: "mydevstudio-v2-card-text-reveal",
  imports: ['import { CardTextReveal } from "@mydevstudio/ui/card-text-reveal";'],
  metadata: { nestable: true },
};
