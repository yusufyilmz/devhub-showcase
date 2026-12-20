// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3936-99778
// source=public-packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const composition = instance.getEnum("composition", {
  "ambient-spotlight": "ambient-spotlight",
  editorial: "editorial",
  "iridescent-accent": "iridescent-accent",
  "premium-beam": "premium-beam",
  "studio-glass": "studio-glass",
});
const card = instance.findInstance("Card");
const title = card.type === "INSTANCE" ? card.getString("Title") : undefined;
const description = card.type === "INSTANCE" ? card.getString("Description") : undefined;

export default {
  example: figma.code`<Card${renderProp("composition", composition)}${renderProp("title", title)}${renderProp("description", description)} />`,
  id: "mydevstudio-v2-card-composition",
  imports: ['import { Card } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
