// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=228-3091
// source=packages/ui-v2/src/overlays/drawer/Drawer.tsx
// component=DrawerContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const direction =
  instance.getEnum("direction", {
    bottom: "bottom",
    left: "left",
    right: "right",
    top: "top",
  }) ?? "bottom";
const title = instance.getString("Title#228:0");
const description = instance.getString("Description#228:6");

export default {
  example: figma.code`<DrawerContent${renderProp("direction", direction)}${renderProp("title", title)}${renderProp("description", description)} />`,
  id: "mydevstudio-v2-drawer",
  imports: ['import { DrawerContent } from "@shared/ui-v2/drawer";'],
  metadata: { nestable: true },
};
