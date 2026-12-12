// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2537-1527
// source=packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

// Existing SectionCard instances can contain a swapped Card with its own overrides.
const card = figma.selectedInstance.findInstance("Card");
const nested =
  card?.type === "INSTANCE" && card.hasCodeConnect() ? card.executeTemplate() : undefined;

export default {
  example: nested?.example ?? figma.code`<Card layout="stack" />`,
  id: "mydevstudio-v2-section-card",
  imports: ['import { Card } from "@shared/ui/card";'],
  metadata: { nestable: true },
};
