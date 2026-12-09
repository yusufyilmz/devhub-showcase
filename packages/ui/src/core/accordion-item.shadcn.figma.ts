// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1-55
// source=packages/ui/src/core/accordion.tsx
// component=AccordionItem

import figma from "figma";

import { accordionItem, accordionOpen } from "../../scripts/code-connect/shadcn/compound-items";

const layer = figma.selectedInstance;
const props = figma.helpers.react.renderProp(
  "defaultValue",
  accordionOpen(layer) ? "question" : undefined,
);

export default {
  example: figma.code`<Accordion type="single" collapsible${props}>${accordionItem(layer, "question")}</Accordion>`,
  id: "shadcn-foundation-accordion-item",
  imports: [
    'import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@shared/ui/core/accordion";',
  ],
};
