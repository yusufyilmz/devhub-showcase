// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=356-13324
// source=packages/ui-v2/src/displays/disclosure-item/DisclosureItem.tsx
// component=DisclosureItem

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
  example: figma.code`<DisclosureItem
  presentation="numbered"
  number=${JSON.stringify(number)}
  title=${JSON.stringify(question)}${state === "open" ? "\n  defaultOpen" : ""}
>
  {${JSON.stringify(answer)}}
</DisclosureItem>`,
  id: "mydevstudio-v2-disclosure-item-numbered",
  imports: ['import { DisclosureItem } from "@shared/ui-v2/disclosure-item";'],
};
