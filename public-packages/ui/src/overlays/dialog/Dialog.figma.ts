// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=173-978
// source=public-packages/ui/src/overlays/dialog/Dialog.tsx
// component=DialogContent

import figma from "figma";

import { buttonSlot } from "../../actions/button/ButtonSlot.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", { lg: "lg", md: "md", sm: "sm" }) ?? "md";
const title = instance.getString("Title");
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Show description");
const showCloseButton = instance.getBoolean("Show close button");
const actions = buttonSlot(instance, "Actions");
const body = instance.getBoolean("Show body")
  ? renderLayers(slotLayers(instance, "Body"))
  : undefined;

export default {
  example: figma.code`<DialogContent${renderProp("size", size)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("showDescription", showDescription)}${renderProp("showCloseButton", showCloseButton)}${actions?.length ? figma.code` actions={<>${actions}</>}` : ""}>${body}</DialogContent>`,
  id: "mydevstudio-v2-dialog",
  imports: ['import { DialogContent } from "@mydevstudio/ui/dialog";'],
  metadata: { nestable: true },
};
