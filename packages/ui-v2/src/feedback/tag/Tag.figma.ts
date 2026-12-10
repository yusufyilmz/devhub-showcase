// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5498
// source=packages/ui-v2/src/feedback/tag/Tag.tsx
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
const showRemove = instance.getBoolean("Show remove#244:14");
const shiny = instance.getBoolean("Shiny#1607:68");

export default {
  example: figma.code`<Tag${renderProp("variant", variant)}${renderProp("size", size)}${renderProp("label", instance.getString("Label#244:10"))}${renderProp("shiny", shiny)}${showRemove ? figma.code` onRemove={() => {}}` : undefined} />`,
  id: "mydevstudio-v2-tag",
  imports: ['import { Tag } from "@shared/ui-v2/tag";'],
  metadata: { nestable: true },
};
