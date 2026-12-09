// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2247-3288
// source=packages/ui/src/sections/portfolio-and-resume/project-facts-case-study/ProjectFacts.tsx
// component=ProjectFacts

import figma from "figma";

const instance = figma.selectedInstance;
const facts = ["Role", "Scope", "Deliverable"].flatMap((name, index) => {
  const fact = instance.findInstance(name);
  if (fact.type !== "INSTANCE") return [];
  return [
    { id: `fact-${index + 1}`, label: fact.getString("Label"), value: fact.getString("Value") },
  ];
});
const layout = instance.getEnum("Layout", { Row: "row", Stack: "stack" });

export default {
  example: figma.code`<ProjectFacts layout="${layout}" facts={${JSON.stringify(facts, null, 2)}} />`,
  id: "mydevstudio-section-project-facts-case-study",
  imports: ['import { ProjectFacts } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
