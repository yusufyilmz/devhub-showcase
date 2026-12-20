// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5498
// source=public-packages/ui/src/feedback/tag/Tag.tsx
// component=Tag

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getEnum("Type", {
  brand: "brand",
  danger: "danger",
  info: "info",
  neutral: "neutral",
  success: "success",
  warning: "warning",
});
const size = instance.getEnum("size", { l: "l", m: "m", s: "s" });
const showRemove = instance.getBoolean("Show remove");
const shiny = instance.getBoolean("Shiny");

export default {
  example: figma.code`<Tag${renderProp("variant", variant)}${renderProp("size", size)}${renderProp("label", instance.getString("Label"))}${renderProp("shiny", shiny)}${showRemove ? figma.code` onRemove={() => {}}` : undefined} />`,
  id: "mydevstudio-v2-tag",
  imports: ['import { Tag } from "@mydevstudio/ui/tag";'],
  metadata: { nestable: true },
};
