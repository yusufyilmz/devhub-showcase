// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2725
// source=public-packages/ui/src/chat/assistant-proposal/AssistantProposal.tsx
// component=AssistantProposal

import figma from "figma";

import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Comparison: "comparison",
  "Review content": "review-content",
  "Stacked comparison": "stacked-comparison",
});

const summary = instance.getBoolean("Show summary") ? instance.getString("Summary") : undefined;
const note = instance.getBoolean("Show draft note") ? instance.getString("Draft note") : undefined;
const facts = instance.getBoolean("Show facts")
  ? figma.code` facts={[${JSON.stringify(instance.getString("Facts to confirm"))}]}`
  : undefined;
const copy =
  layout === "review-content"
    ? figma.code` reviewContent={<>${renderLayers(slotLayers(instance, "Review content"))}</>}`
    : figma.code`${renderProp("currentLabel", instance.getString("Current label"))}${renderProp("currentCopy", instance.getString("Current copy"))}${renderProp("suggestedLabel", instance.getString("Suggested label"))}${renderProp("suggestedCopy", instance.getString("Proposed copy"))}`;
const apply = instance.getBoolean("Show apply") ? " onApply={apply}" : undefined;
const edit = instance.getBoolean("Show edit") ? " onEdit={edit}" : undefined;
const discard = instance.getBoolean("Show dismiss") ? " onDiscard={discard}" : undefined;

export default {
  example: figma.code`<AssistantProposal${renderProp("layout", layout)}${renderProp("title", instance.getString("Title"))}${renderProp("status", instance.getString("Status"))}${renderProp("summary", summary)}${renderProp("draftNote", note)}${facts}${copy}${apply}${edit}${discard} />`,
  id: "mydevstudio-v2-assistant-proposal",
  imports: ['import { AssistantProposal } from "@mydevstudio/ui/assistant-proposal";'],
  metadata: { nestable: true },
};
