// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=173-978
// source=packages/ui-v2/src/overlays/dialog/Dialog.tsx
// component=Dialog

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", { lg: "lg", md: "md", sm: "sm" }) ?? "md";
const title = instance.getString("Title#173:7");
const description = instance.getBoolean("Show description#173:15")
  ? instance.getString("Description#173:11")
  : undefined;
const showCloseButton = instance.getBoolean("Show close button#173:19");

export default {
  example: figma.code`<DialogContent${renderProp("size", size)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("showCloseButton", showCloseButton)} />`,
  id: "mydevstudio-v2-dialog",
  imports: ['import { DialogContent } from "@shared/ui-v2/dialog";'],
  metadata: { nestable: true },
};
