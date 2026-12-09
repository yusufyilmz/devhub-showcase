// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=359-16766
// source=packages/ui/src/sections/help-and-reference/table-of-contents/ContentsRow.tsx
// component=ContentsRow

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  index: instance.getString("Index"),
  label: instance.getString("Label"),
};

export default {
  example: figma.code`<ol><ContentsRow {...${JSON.stringify(props, null, 2)}} targetId={targetSectionId} /></ol>`,
  id: "mydevstudio-sections-contents-row",
  imports: ['import { ContentsRow } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
