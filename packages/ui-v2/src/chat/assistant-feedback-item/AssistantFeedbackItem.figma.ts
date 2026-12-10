// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2800
// source=packages/ui-v2/src/chat/assistant-feedback-item/AssistantFeedbackItem.tsx
// component=AssistantFeedbackItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const resolution = instance.getEnum("Resolution", {
  "Needs input": "needs-input",
  Supported: "supported",
});
const showEditAction = instance.getBoolean("Show edit action#1346:198");

export default {
  example: figma.code`<AssistantFeedbackItem${renderProp("field", instance.getString("Field#1346:201"))}${renderProp("issue", instance.getString("Issue#1346:204"))}${renderProp("recommendation", instance.getString("Recommendation#1346:207"))}${renderProp("resolution", resolution)}${renderProp("showEditAction", showEditAction)} onEdit={edit} />`,
  id: "mydevstudio-v2-assistant-feedback-item",
  imports: ['import { AssistantFeedbackItem } from "@shared/ui-v2/assistant-feedback-item";'],
  metadata: { nestable: true },
};
