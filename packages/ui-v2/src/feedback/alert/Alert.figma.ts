// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3899
// source=packages/ui-v2/src/feedback/alert/Alert.tsx
// component=Alert

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getEnum("Type", {
  default: "default",
  destructive: "destructive",
});
const showDescription = instance.getBoolean("Show description#232:22");

export default {
  example: figma.code`<Alert${renderProp("variant", variant)}${renderProp("title", instance.getString("Title#232:16"))}${renderProp("description", instance.getString("Description#232:19"))}${renderProp("showDescription", showDescription)} />`,
  id: "mydevstudio-v2-alert",
  imports: ['import { Alert } from "@shared/ui-v2/alert";'],
  metadata: { nestable: true },
};
