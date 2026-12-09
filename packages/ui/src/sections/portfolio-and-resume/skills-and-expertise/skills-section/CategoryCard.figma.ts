// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=599-44771
// source=packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/skills-section/CategoryCard.tsx
// component=CategoryCard

import figma from "figma";

const instance = figma.selectedInstance;
const tags = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Tag",
);
const props = {
  skills: tags.flatMap((tag, i) =>
    tag.type === "INSTANCE" ? [{ id: String(i), name: tag.getString("Label") }] : [],
  ),
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<CategoryCard {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-category-card",
  imports: ['import { CategoryCard } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
