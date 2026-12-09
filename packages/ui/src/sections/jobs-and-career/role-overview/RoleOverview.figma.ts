// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2234-1059
// source=packages/ui/src/sections/jobs-and-career/role-overview/RoleOverview.tsx
// component=RoleOverview

import figma from "figma";

const instance = figma.selectedInstance;
const facts = ["Detail fact / Location", "Detail fact / Team", "Detail fact / Employment"].flatMap(
  (name, index) => {
    const fact = instance.findInstance(name);
    if (fact.type !== "INSTANCE") return [];
    return [
      { id: `fact-${index + 1}`, label: fact.getString("Label"), value: fact.getString("Value") },
    ];
  },
);
const button = instance.findInstance("Apply for this role");
const actionLabel = button.type === "INSTANCE" ? button.getString("Label") : "";
const props = {
  company: instance.getString("Eyebrow"),
  description: instance.getString("Summary"),
  facts,
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<RoleOverview {...${JSON.stringify(props, null, 2)}} application={{ state: "open", label: "Applications open", action: { href: applicationHref, label: ${JSON.stringify(actionLabel)} } }} />`,
  id: "mydevstudio-section-role-overview",
  imports: ['import { RoleOverview } from "@shared/ui/sections/jobs-and-career";'],
  metadata: { nestable: true },
};
