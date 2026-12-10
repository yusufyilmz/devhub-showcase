// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2542-1355
// source=packages/ui-v2/src/displays/accordion-collection/AccordionCollection.tsx
// component=AccordionCollection

import figma from "figma";

const instance = figma.selectedInstance;
const presentation = instance.getEnum("Presentation", { Numbered: "numbered", Plain: "plain" });

export default {
  example: figma.code`<AccordionCollection
  label="Frequently asked questions"
  presentation="${presentation}"
  items={[
    { id: "small", title: "Can we start with a small project?", content: "Yes. Start with one clear goal." },
    { id: "work", title: "How do we work together?", content: "We agree a weekly rhythm." },
    { id: "receive", title: "What will I receive?", content: "Source files and a short report." },
  ]}
/>`,
  id: "mydevstudio-v2-accordion-collection",
  imports: ['import { AccordionCollection } from "@shared/ui-v2/accordion-collection";'],
};
