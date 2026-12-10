// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=228-3209
// source=packages/ui-v2/src/overlays/sheet/Sheet.tsx
// component=SheetContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const side =
  instance.getEnum("side", {
    bottom: "bottom",
    left: "left",
    right: "right",
    top: "top",
  }) ?? "right";
const title = instance.getString("Title#228:12");
const description = instance.getString("Description#228:18");
const showCloseButton = instance.getBoolean("Show close button#228:24");

export default {
  example: figma.code`<SheetContent${renderProp("side", side)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("showCloseButton", showCloseButton)} />`,
  id: "mydevstudio-v2-sheet",
  imports: ['import { SheetContent } from "@shared/ui-v2/sheet";'],
  metadata: { nestable: true },
};
