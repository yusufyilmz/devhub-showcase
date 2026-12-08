// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4584
// source=packages/ui/src/navigation/quick-links/QuickLinks.tsx
// component=QuickLinks

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("layout", { column: "column", grid: "grid", row: undefined });
const links = instance.getSlot("Links");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<QuickLinks aria-label="Quick links"${renderProp("layout", layout)}>${links}</QuickLinks>`,
  id: "mydevstudio-quick-links",
  imports: ['import { QuickLinks } from "@shared/ui/quick-links";'],
};
