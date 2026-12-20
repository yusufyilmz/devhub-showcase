// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5664
// source=public-packages/ui/src/effects/scroll-button/ScrollButton.tsx
// component=ScrollButton

import figma from "figma";

const instance = figma.selectedInstance;
const direction = instance.getEnum("direction", { down: "down", up: "up" });

export default {
  example:
    direction === "up"
      ? figma.code`<ScrollButton direction="up" onClick={handleScroll} />`
      : figma.code`<ScrollButton sectionIds={sectionIds} />`,
  id: "mydevstudio-v2-scroll-button",
  imports: ['import { ScrollButton } from "@mydevstudio/ui/scroll-button";'],
  metadata: { nestable: true },
};
