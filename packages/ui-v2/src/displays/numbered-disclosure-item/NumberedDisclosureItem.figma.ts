// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=356-13324
// source=packages/ui-v2/src/displays/numbered-disclosure-item/NumberedDisclosureItem.tsx
// component=NumberedDisclosureItem

import figma from "figma";

const instance = figma.selectedInstance;
const number = instance.getString("Number#356:0");
const question = instance.getString("Question#356:9");
const answer = instance.getString("Answer#356:18");
const state = instance.getEnum("State", {
  Closed: "closed",
  Focus: "closed",
  Hover: "closed",
  Open: "open",
});

export default {
  example: figma.code`<NumberedDisclosureItem
  number=${JSON.stringify(number)}
  question=${JSON.stringify(question)}
  answer=${JSON.stringify(answer)}${state === "open" ? "\n  defaultOpen" : ""}
/>`,
  id: "mydevstudio-v2-numbered-disclosure-item",
  imports: ['import { NumberedDisclosureItem } from "@shared/ui-v2/numbered-disclosure-item";'],
};
