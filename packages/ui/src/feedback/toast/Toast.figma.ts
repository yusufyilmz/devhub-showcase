// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5552
// source=packages/ui/src/feedback/toast/Toast.tsx
// component=Toast

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const type = instance.getEnum("Type", {
  danger: "danger",
  info: "info",
  success: "success",
  warning: "warning",
});
const presentation = instance.getEnum("presentation", {
  compact: "compact",
  inline: "inline",
  toast: "toast",
});
const showDescription =
  presentation === "compact" ? undefined : instance.getBoolean("Show description#1959:49");
const description =
  presentation === "compact" ? undefined : instance.getString("Description#244:32");
const showClose = instance.getBoolean("Show close#244:27");

export default {
  example: figma.code`<Toast${renderProp("type", type)}${renderProp("presentation", presentation)}${renderProp("title", instance.getString("Title#244:22"))}${renderProp("description", description)}${renderProp("showDescription", showDescription)}${renderProp("showClose", showClose)} />`,
  id: "mydevstudio-v2-toast",
  imports: ['import { Toast } from "@shared/ui/toast";'],
  metadata: { nestable: true },
};
