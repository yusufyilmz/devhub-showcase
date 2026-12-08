// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=865-17347
// source=packages/ui/src/cards/catalog-item-card/CatalogItemCard.tsx
// component=CatalogItemCard

import figma from "figma";

const instance = figma.selectedInstance;
const kind = instance.getEnum("kind", {
  app: "app",
  content: "content",
  page: "page",
  template: "template",
});
const state = instance.getEnum("state", { selected: "selected", unavailable: "unavailable" });
const media = instance.getInstanceSwap("Preview media");
const preview = media?.type === "INSTANCE" ? media.executeTemplate().example : null;
const { renderProp } = figma.helpers.react;
const previewProp = preview ? figma.code` preview={${preview}}` : null;

export default {
  example: figma.code`<CatalogItemCard${renderProp("kind", kind ?? "template")}${renderProp("state", state)}${renderProp("title", instance.getString("Title") ?? "")}${renderProp("summary", instance.getString("Summary"))}${renderProp("metadata", instance.getString("Metadata"))}${previewProp} />`,
  id: "mydevstudio-catalog-item-card",
  imports: ['import { CatalogItemCard } from "@shared/ui/catalog-item-card";'],
};
