// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2542-1339
// source=packages/ui-v2/src/displays/disclosure-item/DisclosureItem.tsx
// component=DisclosureItem

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", { Closed: "closed", Focus: "closed", Open: "open" });
const title = "Can we start with a small project?";
const answer = "Yes. Start with one clear goal, such as a research sprint or a key product flow.";

export default {
  example: figma.code`<DisclosureItem title=${JSON.stringify(title)}${state === "open" ? " defaultOpen" : ""}>
  {${JSON.stringify(answer)}}
</DisclosureItem>`,
  id: "mydevstudio-v2-disclosure-item",
  imports: ['import { DisclosureItem } from "@shared/ui-v2/disclosure-item";'],
};
