// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3403-22207
// source=public-packages/ui/src/cards/card/CollectionCard.tsx
// component=CollectionCard

import figma from "figma";

import { actionGroupTemplate } from "../../actions/action-group/ActionGroup.figma.helpers";
import { mediaTemplate } from "../../displays/media/Media.figma.helpers";
import { badgeTemplate } from "../../feedback/badge/Badge.figma.helpers";
import { nestedExample } from "../../utils/nested-example.figma.helpers";

const instance = figma.selectedInstance;

const { renderProp } = figma.helpers.react;
const title = instance.getString("Title");
const metadata = instance.getBoolean("Show metadata") ? instance.getString("Metadata") : undefined;
function nested(name: string) {
  const child = instance.findInstance(name);
  return child?.type === "INSTANCE" && child.hasCodeConnect()
    ? nestedExample(child, mediaTemplate, badgeTemplate, actionGroupTemplate)
    : undefined;
}
const media = instance.getBoolean("Show media") ? nested("Cover media") : undefined;
const status = instance.getBoolean("Show status") ? nested("Status") : undefined;
const actions = instance.getBoolean("Show actions") ? nested("Actions") : undefined;
export default {
  example: figma.code`<CollectionCard${renderProp("title", title)}${renderProp("metadata", metadata)}${media ? figma.code` media={${media}}` : ""}${status ? figma.code` status={${status}}` : ""}${actions ? figma.code` actions={${actions}}` : ""} />`,
  id: "mydevstudio-v2-collection-entry-card",
  imports: ['import { CollectionCard } from "@mydevstudio/ui/card";'],
  metadata: { nestable: true },
};
