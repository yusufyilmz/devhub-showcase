// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2800
// source=public-packages/ui/src/chat/assistant-feedback-item/AssistantFeedbackItem.tsx
// component=AssistantFeedbackItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const resolution = instance.getEnum("Resolution", {
  "Needs input": "needs-input",
  Supported: "supported",
});
const showEditAction = instance.getBoolean("Show edit action");

export default {
  example: figma.code`<AssistantFeedbackItem${renderProp("field", instance.getString("Field"))}${renderProp("issue", instance.getString("Issue"))}${renderProp("recommendation", instance.getString("Recommendation"))}${renderProp("resolution", resolution)}${renderProp("showEditAction", showEditAction)} onEdit={edit} />`,
  id: "mydevstudio-v2-assistant-feedback-item",
  imports: ['import { AssistantFeedbackItem } from "@mydevstudio/ui/assistant-feedback-item";'],
  metadata: { nestable: true },
};
