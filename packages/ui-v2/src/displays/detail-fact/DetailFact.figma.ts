// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2232-5581
// source=packages/ui-v2/src/displays/detail-fact/DetailFact.tsx
// component=DetailFact

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label#2232:0");
const value = instance.getString("Value#2232:1");

export default {
  example: figma.code`<dl>
  <DetailFact label=${JSON.stringify(label)} value=${JSON.stringify(value)} />
</dl>`,
  id: "mydevstudio-v2-detail-fact",
  imports: ['import { DetailFact } from "@shared/ui-v2/detail-fact";'],
};
