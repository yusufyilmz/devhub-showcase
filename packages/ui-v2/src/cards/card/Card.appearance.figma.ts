// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=135-587
// source=packages/ui-v2/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const appearance = instance.getEnum("appearance", {
  default: "default",
  header: "header",
  muted: "muted",
  none: "none",
  subtle: "subtle",
});

export default {
  example: figma.code`<Card${renderProp("appearance", appearance)} title=${instance.getString("Title")}>${instance.getString("Body")}</Card>`,
  id: "mydevstudio-v2-card-appearance",
  imports: ['import { Card } from "@shared/ui-v2/card";'],
  metadata: { nestable: true },
};
