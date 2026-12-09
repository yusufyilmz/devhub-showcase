// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2354-5912
// source=packages/ui/src/sections/jobs-and-career/job-detail/JobDetail.tsx
// component=JobDetail

import figma from "figma";

const node = figma.selectedInstance;
const overview = node.findInstance("Role overview");
const roleFacts =
  overview.type === "INSTANCE"
    ? ["Location", "Team", "Employment"].flatMap((name, index) => {
        const fact = overview.findInstance(`Detail fact / ${name}`);
        return fact.type === "INSTANCE"
          ? [
              {
                id: `role-${index + 1}`,
                label: fact.getString("Label"),
                value: fact.getString("Value"),
              },
            ]
          : [];
      })
    : [];
const facts = [
  "Company",
  ...(node.getBoolean("Show compensation") ? ["Compensation"] : []),
].flatMap((name) => {
  const fact = node.findInstance(`Fact · ${name}`);
  return fact.type === "INSTANCE"
    ? [{ id: name, label: fact.getString("Label"), value: fact.getString("Value") }]
    : [];
});
const props = {
  applicationNote: node.getString("Application note"),
  facts,
  groups: ["Your work", "What you bring", "What we offer"].flatMap((name, index) => {
    const group = node.findInstance(name);
    return group.type === "INSTANCE"
      ? [
          {
            id: `group-${index}`,
            paragraphs: group
              .getString("Block body")
              .split(/\n+/)
              .filter(Boolean)
              .map((text, index) => ({ id: `p-${index}`, text })),
            title: group.getString("Block title"),
          },
        ]
      : [];
  }),
  hideFactsTitle: true,
  role: {
    company: overview.type === "INSTANCE" ? overview.getString("Eyebrow") : "",
    description: overview.type === "INSTANCE" ? overview.getString("Summary") : "",
    facts: roleFacts,
    title: overview.type === "INSTANCE" ? overview.getString("Title") : "",
  },
};
const action = node.findInstance("Apply for this role");
const actionCode =
  node.getBoolean("Show application action") && action.type === "INSTANCE"
    ? `, action:{href:applicationHref,label:${JSON.stringify(action.getString("Label"))}}`
    : "";

export default {
  example: figma.code`<JobDetail {...${JSON.stringify(props, null, 2)}} application={{ state:"open",label:${JSON.stringify(node.getString("Application status"))}${actionCode} }} />`,
  id: "mydevstudio-catalog-2354-5912",
  imports: ['import { JobDetail } from "@shared/ui/sections/jobs-and-career";'],
  metadata: { nestable: true },
};
