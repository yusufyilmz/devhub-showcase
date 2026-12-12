// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5514
// source=packages/ui-v2/src/feedback/toast/Toast.tsx
// component=Toast

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const type = instance.getEnum("severity", {
  error: "danger",
  info: "info",
  success: "success",
});
const dismissible = instance.getBoolean("Dismiss focused#1520:3");

export default {
  example: figma.code`<Toast presentation="toast" showDescription={false}${renderProp("type", type)}${renderProp("title", instance.getString("Message#244:18"))}${dismissible ? figma.code` showClose` : undefined} />`,
  id: "mydevstudio-v2-toast-message",
  imports: ['import { Toast } from "@shared/ui-v2/toast";'],
  metadata: { nestable: true },
};
