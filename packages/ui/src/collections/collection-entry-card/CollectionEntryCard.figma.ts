// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3403-22207
// source=packages/ui/src/collections/collection-entry-card/CollectionEntryCard.tsx
// component=CollectionEntryCard

import figma from "figma";

const instance = figma.selectedInstance;

const { renderProp } = figma.helpers.react;
const title = instance.getString("Title#3403:0");
const metadata = instance.getBoolean("Show metadata#3403:4")
  ? instance.getString("Metadata#3403:1")
  : undefined;
function nested(name: string) {
  const child = instance.findInstance(name);
  return child?.type === "INSTANCE" && child.hasCodeConnect()
    ? child.executeTemplate().example
    : undefined;
}
const media = instance.getBoolean("Show media#3403:2") ? nested("Cover media") : undefined;
const status = instance.getBoolean("Show status#3403:3") ? nested("Status") : undefined;
const actions = instance.getBoolean("Show actions#3403:5") ? nested("Actions") : undefined;
export default {
  example: figma.code`<CollectionEntryCard${renderProp("title", title)}${renderProp("metadata", metadata)}${media ? figma.code` media={${media}}` : ""}${status ? figma.code` status={${status}}` : ""}${actions ? figma.code` actions={${actions}}` : ""} />`,
  id: "mydevstudio-v2-collection-entry-card",
  imports: ['import { CollectionEntryCard } from "@shared/ui/collection-entry-card";'],
  metadata: { nestable: true },
};
