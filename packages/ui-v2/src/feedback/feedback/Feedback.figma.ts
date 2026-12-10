// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5552
// source=packages/ui-v2/src/feedback/feedback/Feedback.tsx
// component=Feedback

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
  inline: "inline",
  toast: "toast",
});
const showDescription = instance.getBoolean("Show description#1959:49");
const showClose = instance.getBoolean("Show close#244:27");

export default {
  example: figma.code`<Feedback${renderProp("type", type)}${renderProp("presentation", presentation)}${renderProp("title", instance.getString("Title#244:22"))}${renderProp("description", instance.getString("Description#244:32"))}${renderProp("showDescription", showDescription)}${renderProp("showClose", showClose)} />`,
  id: "mydevstudio-v2-feedback",
  imports: ['import { Feedback } from "@shared/ui-v2/feedback";'],
  metadata: { nestable: true },
};
