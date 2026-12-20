// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2537-1527
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

import { cardTemplate } from "../../../cards/card/Card.figma.helpers";

// Existing SectionCard instances can contain a swapped Card with its own overrides.
const card = figma.selectedInstance.findInstance("Card");
function example() {
  if (card.type !== "INSTANCE" || !card.hasCodeConnect())
    return figma.code`<Card layout="stack" />`;
  // The legacy published Card emits unquoted props. Keep the actual instance overrides.
  if (card.codeConnectId() === cardTemplate.id) return cardTemplate.render(card).example;
  return figma.code`${card.executeTemplate().example}`;
}

export default {
  example: example(),
  id: "mydevstudio-v2-section-card",
  imports: ['import { Card } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
