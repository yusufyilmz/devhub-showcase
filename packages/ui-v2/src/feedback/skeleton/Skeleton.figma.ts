// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=216-2738
// source=packages/ui-v2/src/feedback/skeleton/Skeleton.tsx
// component=Skeleton

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const shape = instance.getEnum("shape", {
  block: "block",
  circle: "circle",
  line: "line",
});

export default {
  example: figma.code`<Skeleton${renderProp("shape", shape)} />`,
  id: "mydevstudio-v2-skeleton",
  imports: ['import { Skeleton } from "@shared/ui-v2/skeleton";'],
  metadata: { nestable: true },
};
