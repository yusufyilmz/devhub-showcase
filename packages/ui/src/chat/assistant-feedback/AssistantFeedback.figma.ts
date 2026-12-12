// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2817
// source=packages/ui/src/chat/assistant-feedback/AssistantFeedback.tsx
// component=AssistantFeedback

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<AssistantFeedback${figma.helpers.react.renderProp("heading", instance.getString("Heading"))}>
  ${instance.getSlot("Feedback entries")}
</AssistantFeedback>`,
  id: "mydevstudio-v2-assistant-feedback",
  imports: ['import { AssistantFeedback } from "@shared/ui/assistant-feedback";'],
  metadata: { nestable: true },
};
