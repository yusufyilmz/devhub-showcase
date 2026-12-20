// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-4523
// source=shared/ui/src/navigation/quick-links/QuickLinkItem.tsx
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
const showDescription = instance.getBoolean("Show description");

export default {
  example: figma.code`<QuickLinkItem${renderProp("disabled", disabled)}${renderProp("description", showDescription ? instance.getString("Description") : undefined)}${renderProp("title", instance.getString("Title"))} href="#" />`,
  id: "mydevstudio-v2-quick-link-item",
  imports: ['import { QuickLinkItem } from "@mydevstudio/ui/quick-links";'],
  metadata: { nestable: true },
};
