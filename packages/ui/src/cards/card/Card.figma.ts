// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-474
// source=packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const type = instance.getEnum("Type", {
  default: "default",
  elevated: "elevated",
  ghost: "ghost",
  glass: "glass",
  gradient: "gradient",
  outline: "outline",
  subtle: "subtle",
});
const layout = instance.getEnum("layout", {
  custom: "custom",
  plain: "plain",
  stack: "stack",
});
const showDescription = instance.getBoolean("Show description");
const showBody = instance.getBoolean("Show body");

export default {
  example:
    layout === "custom"
      ? figma.code`<Card${renderProp("type", type)} layout="custom">${instance.getSlot("Content#3380:65")}</Card>`
      : figma.code`<Card${renderProp("type", type)}${renderProp("layout", layout)}${renderProp("showDescription", showDescription)}${renderProp("showBody", showBody)} title=${instance.getString("Title")} description=${instance.getString("Description")}>${instance.getString("Body")}</Card>`,
  id: "mydevstudio-v2-card",
  imports: ['import { Card } from "@shared/ui/card";'],
  metadata: { nestable: true },
};
