// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4584
// source=public-packages/ui/src/navigation/quick-links/QuickLinks.tsx
// component=QuickLinks

import figma from "figma";

import { withTemplate } from "../../__mocks__/nested-example.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";
import { quickLinkTemplate } from "./QuickLinkItem.figma.helpers";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", {
  column: "column",
  grid: "grid",
  row: "row",
});

export default {
  example: figma.code`<QuickLinks${renderProp("layout", layout)} aria-label="Quick links">${renderLayers(slotLayers(instance, "Links"), withTemplate(quickLinkTemplate))}</QuickLinks>`,
  id: "mystudio-v2-quick-links",
  imports: ['import { QuickLinks } from "@mystudio/ui/quick-links";'],
  metadata: { nestable: true },
};
