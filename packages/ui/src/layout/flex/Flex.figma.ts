// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=173-929
// source=packages/ui/src/layout/flex/Flex.tsx
// component=Flex

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const direction = instance.getEnum("direction", { column: "column", row: "row" });
const gap = instance.getEnum("gap", {
  lg: "lg",
  md: "md",
  none: "none",
  sm: "sm",
  xl: "xl",
  xs: "xs",
});
const wrap = instance.getEnum("wrap", { false: "false", true: "true" });
const content = instance.getSlot("Content#173:0");

export default {
  example: figma.code`<Flex${renderProp("direction", direction)}${renderProp("gap", gap)}${renderProp("wrap", wrap === "true" || undefined)}>${content}</Flex>`,
  id: "mydevstudio-v2-flex",
  imports: ['import { Flex } from "@shared/ui/flex";'],
  metadata: { nestable: true },
};
