// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3906
// source=packages/ui-v2/src/feedback/empty-state/EmptyState.tsx
// component=EmptyState

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<EmptyState${renderProp("title", instance.getString("Title#232:25"))}${renderProp("description", instance.getString("Description#232:26"))} />`,
  id: "mydevstudio-v2-empty-state",
  imports: ['import { EmptyState } from "@shared/ui-v2/empty-state";'],
  metadata: { nestable: true },
};
