// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5470
// source=packages/ui-v2/src/overlays/alert-dialog/AlertDialog.tsx
// component=AlertDialogContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", { default: "default", sm: "sm" }) ?? "default";
const title = instance.getString("Title#244:0");
const description = instance.getString("Description#244:3");
const showMedia = instance.getBoolean("Show media#2669:2");

export default {
  example: figma.code`<AlertDialogContent${renderProp("size", size)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("showMedia", showMedia)} />`,
  id: "mydevstudio-v2-alert-dialog",
  imports: ['import { AlertDialogContent } from "@shared/ui-v2/alert-dialog";'],
  metadata: { nestable: true },
};
