// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5664
// source=packages/ui-v2/src/actions/scroll-button/ScrollButton.tsx
// component=ScrollButton

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const direction = instance.getEnum("direction", { down: "down", up: "up" });

export default {
  example: figma.code`<ScrollButton${renderProp("direction", direction)} onClick={handleScroll} />`,
  id: "mydevstudio-v2-scroll-button",
  imports: ['import { ScrollButton } from "@shared/ui-v2/scroll-button";'],
  metadata: { nestable: true },
};
