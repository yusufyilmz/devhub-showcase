// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6716
// source=packages/ui/src/sections/structure-and-composition/accordion-section/ChapterRow.tsx
// component=ChapterRow

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  number: instance.getString("Number"),
  title: instance.getString("Title"),
  value: instance.id,
};
const open = instance.getEnum("Open", { false: false, true: true });

export default {
  example: figma.code`<Accordion type="single" collapsible defaultValue={${JSON.stringify(open ? props.value : "")}}><ChapterRow {...${JSON.stringify(props, null, 2)}} /></Accordion>`,
  id: "mydevstudio-sections-chapter-row",
  imports: [
    'import { Accordion } from "@shared/ui/accordion";',
    'import { ChapterRow } from "@shared/ui/sections/structure-and-composition";',
  ],
  metadata: { nestable: true },
};
