// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4584
// source=packages/ui/src/navigation/quick-links/QuickLinks.tsx
// component=QuickLinks

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", {
  column: "column",
  grid: "grid",
  row: "row",
});

export default {
  example: figma.code`<QuickLinks${renderProp("layout", layout)} aria-label="Quick links">${instance.getSlot("Links#1336:45")}</QuickLinks>`,
  id: "mydevstudio-v2-quick-links",
  imports: ['import { QuickLinks } from "@shared/ui/quick-links";'],
  metadata: { nestable: true },
};
