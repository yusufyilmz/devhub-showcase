// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2817
// source=packages/ui-v2/src/chat/assistant-feedback/AssistantFeedback.tsx
// component=AssistantFeedback

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<AssistantFeedback heading={${instance.getString("Heading#1346:210")}}>
  {${figma.children("Feedback entries#1346:211")}}
</AssistantFeedback>`,
  id: "mydevstudio-v2-assistant-feedback",
  imports: ['import { AssistantFeedback } from "@shared/ui-v2/assistant-feedback";'],
  metadata: { nestable: true },
};
