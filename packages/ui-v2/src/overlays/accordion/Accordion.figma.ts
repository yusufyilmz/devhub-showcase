// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=220-2800
// source=packages/ui-v2/src/overlays/accordion/Accordion.tsx
// component=AccordionTrigger

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const heading = instance.getString("Heading#220:0");
const content = instance.getString("Content#220:3");

export default {
  example: figma.code`<Accordion type="single" collapsible${renderProp("defaultValue", "item")}><AccordionItem value="item"><AccordionTrigger>${heading}</AccordionTrigger><AccordionContent>${content}</AccordionContent></AccordionItem></Accordion>`,
  id: "mydevstudio-v2-accordion",
  imports: [
    'import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@shared/ui-v2/accordion";',
  ],
  metadata: { nestable: true },
};
