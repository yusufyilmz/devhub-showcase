// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5493
// source=packages/ui-v2/src/feedback/chip/Chip.tsx
// component=Chip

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
const selected = instance.getEnum("selected", { false: false, true: true });
const focused = instance.getBoolean("Focused#1520:0");
const size = instance.getEnum("size", { l: "l", m: "m", s: "s" });
const shiny = instance.getBoolean("Shiny#1607:87");

export default {
  example: figma.code`<Chip${renderProp("variant", variant)}${renderProp("selected", selected)}${renderProp("size", size)}${renderProp("shiny", shiny)}${renderProp("focused", focused)}${renderProp("label", instance.getString("Label#244:7"))} />`,
  id: "mydevstudio-v2-chip",
  imports: ['import { Chip } from "@shared/ui-v2/chip";'],
  metadata: { nestable: true },
};
