// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2540-1378
// source=packages/ui-v2/src/cards/content-item/ContentItem.tsx
// component=ContentItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Row: "row",
  Stack: "stack",
});
const showLeading = instance.getBoolean("Show leading");
const showActions = instance.getBoolean("Show actions");

export default {
  example: figma.code`<ContentItem${renderProp("layout", layout)}${renderProp("showLeading", showLeading)}${renderProp("showActions", showActions)}>${instance.getString("Content")}</ContentItem>`,
  id: "mydevstudio-v2-content-item",
  imports: ['import { ContentItem } from "@shared/ui-v2/content-item";'],
  metadata: { nestable: true },
};
