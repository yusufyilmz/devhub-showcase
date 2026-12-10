// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=135-605
// source=packages/ui-v2/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const pattern = instance.getEnum("pattern", {
  dots: "dots",
  grid: "grid",
  off: "off",
});

export default {
  example: figma.code`<Card${renderProp("pattern", pattern)} />`,
  id: "mydevstudio-v2-card-pattern",
  imports: ['import { Card } from "@shared/ui-v2/card";'],
  metadata: { nestable: true },
};
