// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=216-2738
// source=public-packages/ui/src/feedback/skeleton/Skeleton.tsx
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
  imports: ['import { Skeleton } from "@mydevstudio/ui/skeleton";'],
  metadata: { nestable: true },
};
