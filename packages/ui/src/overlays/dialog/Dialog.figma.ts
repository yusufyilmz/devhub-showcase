// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=173-978
// source=packages/ui/src/overlays/dialog/Dialog.tsx
// component=DialogContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", { lg: "lg", md: "md", sm: "sm" }) ?? "md";
const title = instance.getString("Title#173:7");
const description = instance.getString("Description#173:11");
const showDescription = instance.getBoolean("Show description#173:15");
const showCloseButton = instance.getBoolean("Show close button#173:19");
const actions = instance.getSlot("Actions#173:23");
const body = instance.getBoolean("Show body#173:31") ? instance.getSlot("Body#173:27") : undefined;

export default {
  example: figma.code`<DialogContent${renderProp("size", size)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("showDescription", showDescription)}${renderProp("showCloseButton", showCloseButton)}${actions?.length ? figma.code` actions={<>${actions}</>}` : ""}>${body}</DialogContent>`,
  id: "mydevstudio-v2-dialog",
  imports: ['import { DialogContent } from "@shared/ui/dialog";'],
  metadata: { nestable: true },
};
