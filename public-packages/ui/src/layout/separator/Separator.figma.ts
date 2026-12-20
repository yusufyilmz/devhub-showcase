// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2273
// source=public-packages/ui/src/layout/separator/Separator.tsx
// component=Separator

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const orientation = instance.getEnum("orientation", {
  horizontal: "horizontal",
  vertical: "vertical",
});

export default {
  example: figma.code`<Separator${renderProp("orientation", orientation)} />`,
  id: "mydevstudio-v2-separator",
  imports: ['import { Separator } from "@mydevstudio/ui/separator";'],
  metadata: { nestable: true },
};
