// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5649
// source=public-packages/ui/src/layout/aspect-ratio/AspectRatio.tsx
// component=AspectRatio

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const ratio = instance.getEnum("ratio", { "1:1": "1:1", "4:3": "4:3", "16:9": "16:9" });

export default {
  example: figma.code`<AspectRatio${renderProp("ratio", ratio)} />`,
  id: "mydevstudio-v2-aspect-ratio",
  imports: ['import { AspectRatio } from "@mydevstudio/ui/aspect-ratio";'],
  metadata: { nestable: true },
};
