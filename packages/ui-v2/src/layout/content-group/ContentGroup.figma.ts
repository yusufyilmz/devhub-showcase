// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2571-3376
// source=packages/ui-v2/src/layout/content-group/ContentGroup.tsx
// component=ContentGroup

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Grid: "grid",
  Row: "row",
  Split: "split",
  Stack: "stack",
});

export default {
  example: figma.code`<ContentGroup${renderProp("layout", layout)}>{/* Blocks */}</ContentGroup>`,
  id: "mydevstudio-v2-content-group",
  imports: ['import { ContentGroup } from "@shared/ui-v2/content-group";'],
  metadata: { nestable: true },
};
