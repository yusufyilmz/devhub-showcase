// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1376-2295
// source=packages/ui/src/sections/portfolio-and-resume/skills-and-expertise/SkillsRenderers.tsx
// component=SkillsRenderers

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findText("Title", { traverseInstances: true });
const props = {
  groups: ["Interfaces", "Research", "Frontend", "Delivery"].map((group) => ({
    description: instance.getString(`${group} skills`),
    id: group.toLowerCase(),
    title: instance.getString(`${group} group`),
  })),
  renderer: instance.getEnum("Renderer", { Accordion: "accordion", Cards: "cards", List: "list" }),
  title: heading?.type === "TEXT" ? heading.textContent : "Skills",
};

export default {
  example: figma.code`<SkillsRenderers {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-skills-renderers",
  imports: ['import { SkillsRenderers } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
