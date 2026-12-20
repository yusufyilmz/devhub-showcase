// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18643
// source=public-packages/ui/src/chat/ai-suggestion-card/AISuggestionCard.tsx
// component=AISuggestionCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<AISuggestionCard${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))} onClick={pick} />`,
  id: "mydevstudio-v2-ai-suggestion-card",
  imports: ['import { AISuggestionCard } from "@mydevstudio/ui/ai-suggestion-card";'],
  metadata: { nestable: true },
};
