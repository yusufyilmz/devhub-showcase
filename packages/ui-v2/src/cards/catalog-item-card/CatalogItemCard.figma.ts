// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=865-17347
// source=packages/ui-v2/src/cards/catalog-item-card/CatalogItemCard.tsx
// component=CatalogItemCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const kind = instance.getEnum("kind", {
  app: "app",
  content: "content",
  page: "page",
  template: "template",
});
const state = instance.getEnum("state", {
  default: "default",
  selected: "selected",
  unavailable: "unavailable",
});

export default {
  example: figma.code`<CatalogItemCard${renderProp("kind", kind)}${renderProp("state", state)} title=${instance.getString("Title#865:13")} summary=${instance.getString("Summary#865:26")} metadata=${instance.getString("Metadata#865:39")} />`,
  id: "mydevstudio-v2-catalog-item-card",
  imports: ['import { CatalogItemCard } from "@shared/ui-v2/catalog-item-card";'],
  metadata: { nestable: false },
};
