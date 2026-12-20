// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=865-17347
// source=public-packages/ui/src/cards/catalog-card/CatalogCard.tsx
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
  example: figma.code`<CatalogItemCard${renderProp("kind", kind)}${renderProp("state", state)}${renderProp("title", instance.getString("Title"))}${renderProp("summary", instance.getString("Summary"))}${renderProp("metadata", instance.getString("Metadata"))} />`,
  id: "mydevstudio-v2-catalog-card",
  imports: ['import { CatalogItemCard } from "@mydevstudio/ui/catalog-card";'],
  metadata: { nestable: false },
};
