// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=173-929
// source=packages/ui-v2/src/layout/flex/Flex.tsx
// component=Flex

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const direction = instance.getEnum("direction", { column: "column", row: "row" });
const gap = instance.getEnum("gap", { lg: "lg", md: "md", sm: "sm" });

export default {
  example: figma.code`<Flex${renderProp("direction", direction)}${renderProp("gap", gap)} />`,
  id: "mydevstudio-v2-flex",
  imports: ['import { Flex } from "@shared/ui-v2/flex";'],
  metadata: { nestable: true },
};
