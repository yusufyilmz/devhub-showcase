// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=356-13324
// source=packages/ui/src/sections/help-and-reference/faq/FAQItem.tsx
// component=FAQItem

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  answer: instance.getString("Answer"),
  defaultOpen: instance.getEnum("State", { Closed: false, Focus: false, Hover: false, Open: true }),
  number: instance.getString("Number"),
  question: instance.getString("Question"),
};

export default {
  example: figma.code`<Item {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-sections-faqitem",
  imports: ['import { Item } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
