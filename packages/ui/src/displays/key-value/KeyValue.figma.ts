// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2232-5581
// source=packages/ui/src/displays/key-value/KeyValue.tsx
// component=KeyValue

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label#2232:0");
const value = instance.getString("Value#2232:1");

export default {
  example: figma.code`<dl>
  <KeyValue label=${JSON.stringify(label)} value=${JSON.stringify(value)} />
</dl>`,
  id: "mydevstudio-v2-detail-fact",
  imports: ['import { KeyValue } from "@shared/ui/key-value";'],
};
