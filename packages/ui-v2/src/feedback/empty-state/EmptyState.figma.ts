// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3906
// source=packages/ui-v2/src/feedback/empty-state/EmptyState.tsx
// component=EmptyState

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

const iconSwap = instance.getBoolean("Show icon#830:1")
  ? instance.getInstanceSwap("Icon#830:0")
  : undefined;
const icon = iconSwap?.type === "INSTANCE" ? iconSwap.executeTemplate().example : undefined;
const actions = instance.getSlot("Actions#232:27");

export default {
  example: figma.code`<EmptyState${renderProp("title", instance.getString("Title#232:25"))}${renderProp("description", instance.getString("Description#232:26"))}${icon ? figma.code` icon={${icon}}` : ""}${actions ? figma.code` actions={${actions}}` : ""} />`,
  id: "mydevstudio-v2-empty-state",
  imports: ['import { EmptyState } from "@shared/ui-v2/empty-state";'],
  metadata: { nestable: true },
};
