// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4584
// source=packages/ui-v2/src/navigation/quick-links/QuickLinks.tsx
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
  example: figma.code`<QuickLinks${renderProp("layout", layout)} aria-label="Quick links">{/* QuickLinkItem list */}</QuickLinks>`,
  id: "mydevstudio-v2-quick-links",
  imports: ['import { QuickLinks } from "@shared/ui-v2/quick-links";'],
  metadata: { nestable: true },
};
