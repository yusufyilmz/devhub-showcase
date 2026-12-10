// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2725
// source=packages/ui-v2/src/chat/assistant-proposal/AssistantProposal.tsx
// component=AssistantProposal

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Comparison: "comparison",
  "Review content": "review-content",
  "Stacked comparison": "stacked-comparison",
});

export default {
  example: figma.code`<AssistantProposal${renderProp("layout", layout)}${renderProp("title", instance.getString("Title#1346:142"))}${renderProp("status", instance.getString("Status#1346:146"))}${renderProp("summary", instance.getString("Summary#1346:150"))}${renderProp("currentCopy", instance.getString("Current copy#1346:166"))}${renderProp("suggestedCopy", instance.getString("Proposed copy#1346:170"))} onApply={apply} onEdit={edit} onDiscard={discard} />`,
  id: "mydevstudio-v2-assistant-proposal",
  imports: ['import { AssistantProposal } from "@shared/ui-v2/assistant-proposal";'],
  metadata: { nestable: true },
};
