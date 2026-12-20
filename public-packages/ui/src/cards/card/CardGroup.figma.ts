// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=680-5382
// source=public-packages/ui/src/cards/card/CardGroup.tsx
// component=CardGroup

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const group = instance.getEnum("group", {
  expandable: "expandable",
  focus: "focus",
  metrics: "metrics",
});

export default {
  example: figma.code`<CardGroup${renderProp("group", group)}>{/* Card items */}</CardGroup>`,
  id: "mydevstudio-v2-card-group",
  imports: ['import { CardGroup } from "@mydevstudio/ui/card-group";'],
  metadata: { nestable: true },
};
