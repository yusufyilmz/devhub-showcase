// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5514
// source=packages/ui-v2/src/feedback/toast/Toast.tsx
// component=Toast

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const severity = instance.getEnum("severity", {
  error: "error",
  info: "info",
  success: "success",
});
const dismissible = instance.getBoolean("Dismiss focused#1520:3");

export default {
  example: figma.code`<Toast${renderProp("severity", severity)}${renderProp("message", instance.getString("Message#244:18"))}${dismissible ? figma.code` onDismiss={() => {}}` : undefined} />`,
  id: "mydevstudio-v2-toast",
  imports: ['import { Toast } from "@shared/ui-v2/toast";'],
  metadata: { nestable: true },
};
