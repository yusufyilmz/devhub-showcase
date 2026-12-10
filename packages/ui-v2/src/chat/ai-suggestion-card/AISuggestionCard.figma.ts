// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18643
// source=packages/ui-v2/src/chat/ai-suggestion-card/AISuggestionCard.tsx
// component=AISuggestionCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<AISuggestionCard${renderProp("title", instance.getString("Title#868:8"))}${renderProp("description", instance.getString("Description#868:11"))} onClick={pick} />`,
  id: "mydevstudio-v2-ai-suggestion-card",
  imports: ['import { AISuggestionCard } from "@shared/ui-v2/ai-suggestion-card";'],
  metadata: { nestable: true },
};
