// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4523
// source=packages/ui/src/navigation/quick-links/QuickLinkItem.tsx
// component=QuickLinkItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const disabled = instance.getEnum("state", {
  default: false,
  disabled: true,
  focus: false,
  hover: false,
});
const showDescription = instance.getBoolean("Show description#1336:10");

export default {
  example: figma.code`<QuickLinkItem${renderProp("disabled", disabled)}${renderProp("description", showDescription ? instance.getString("Description#1336:5") : undefined)}${renderProp("title", instance.getString("Title#1336:0"))} href="#" />`,
  id: "mydevstudio-v2-quick-link-item",
  imports: ['import { QuickLinkItem } from "@shared/ui/quick-links";'],
  metadata: { nestable: true },
};
