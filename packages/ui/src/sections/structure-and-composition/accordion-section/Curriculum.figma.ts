// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-9105
// source=packages/ui/src/sections/structure-and-composition/accordion-section/Curriculum.tsx
// component=Curriculum

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("Course heading");
const rows = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && /^Lesson [1-6]$/.test(layer.name),
);
const lessons = rows.flatMap((row) =>
  row.type === "INSTANCE"
    ? [
        {
          body: row.getString("Body"),
          id: row.id,
          number: row.getString("Number"),
          title: row.getString("Title"),
        },
      ]
    : [],
);
const defaultOpen = rows.flatMap((row) =>
  row.type === "INSTANCE" && row.getEnum("Open", { false: false, true: true }) ? [row.id] : [],
);
const props = {
  defaultOpen,
  description:
    heading.type === "INSTANCE" && heading.getBoolean("Show description")
      ? heading.getString("description")
      : undefined,
  eyebrow:
    heading.type === "INSTANCE" && heading.getBoolean("Show eyebrow")
      ? heading.getString("eyebrow")
      : undefined,
  lessons,
  title: heading.type === "INSTANCE" ? heading.getString("title") : "",
};

export default {
  example: figma.code`<Curriculum {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-sections-curriculum",
  imports: ['import { Curriculum } from "@shared/ui/sections/structure-and-composition";'],
  metadata: { nestable: true },
};
