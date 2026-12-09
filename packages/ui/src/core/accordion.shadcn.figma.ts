// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=6-237
// source=packages/ui/src/core/accordion.tsx
// component=Accordion

import figma from "figma";

import { accordionItem, accordionOpen } from "../../scripts/code-connect/shadcn/compound-items";
import { instances, join } from "../../scripts/code-connect/shadcn/layers";

const items = instances(figma.selectedInstance, "accordion Item");
const open = items.findIndex(accordionOpen);
const props = figma.helpers.react.renderProp(
  "defaultValue",
  open >= 0 ? `question-${open + 1}` : undefined,
);
const children = join(items.map((item, index) => accordionItem(item, `question-${index + 1}`)));

export default {
  example: figma.code`<Accordion type="single" collapsible${props}>${children}</Accordion>`,
  id: "shadcn-foundation-accordion",
  imports: [
    'import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@shared/ui/core/accordion";',
  ],
};
