// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3936-111859
// source=public-packages/ui/src/layout/background/Background.tsx
// component=Background

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const composition = instance.getEnum("composition", {
  "ambient-spotlight": "ambient-spotlight",
  editorial: "editorial",
  "iridescent-accent": "iridescent-accent",
  "premium-beam": "premium-beam",
  "studio-glass": "studio-glass",
});
export default {
  example: figma.code`<Background${renderProp("composition", composition)} />`,
  id: "mydevstudio-v2-background-composition",
  imports: ['import { Background } from "@mydevstudio/ui/background";'],
  metadata: { nestable: true },
};
