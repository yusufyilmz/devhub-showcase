// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2542-1390
// source=public-packages/ui/src/sections/core/split-layout/SplitLayout.tsx
// component=SplitLayout

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  "Aside-left": "aside-left",
  "Aside-right": "aside-right",
  Stacked: "stacked",
});

export default {
  example: figma.code`<SplitLayout${renderProp("layout", layout)} aside={<>{/* SectionHeader */}</>}>{/* Content */}</SplitLayout>`,
  id: "mydevstudio-v2-split-layout",
  imports: ['import { SplitLayout } from "@mydevstudio/ui/split-layout";'],
  metadata: { nestable: true },
};
