// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1020-4515
// source=packages/ui/src/sections/jobs-and-career/job-listings/job-listings/JobListingsPublic.tsx
// component=JobListingsPublic

import figma from "figma";

import { text } from "../../../../../scripts/code-connect/shadcn/layers";

const node = figma.selectedInstance;
const layout = node.getEnum("Layout", {
  "Compact index": "compact-index",
  "Role cards": "role-cards",
});
function chip(name: string) {
  const result = node.findInstance(name);
  return result.type === "INSTANCE" ? result.getString("Label") : name;
}
const props = {
  allLabel: chip("All listings"),
  description: text(
    node,
    "This sample page shows curated roles. Your applications, contacts and notes stay private.",
  ),
  filters: [
    { id: "open", label: chip("Open roles") },
    { id: "closed", label: chip("Closed") },
  ],
  layout,
  title: text(node, "Published listings"),
};
const button = node.findInstance("View sample posting");
const open = {
  company: text(node, "Sample studio · Remote"),
  filterIds: ["open"],
  id: "listing-1",
  summary: text(node, "Full time · English and Turkish editorial content."),
  title: text(node, "Content designer"),
};
const closed = {
  application: { label: text(node, "Applications are closed."), state: "closed" },
  company: text(node, "Sample team · Hybrid"),
  filterIds: ["closed"],
  id: "listing-2",
  summary: text(node, "Closed listing · Applications are no longer accepted."),
  title: text(node, "Design systems engineer"),
};

export default {
  example: figma.code`<PublicJobListings {...${JSON.stringify(props, null, 2)}} listings={[{ ...${JSON.stringify(open)}, application:{state:"open",action:{href:listingHref,label:${JSON.stringify(button.type === "INSTANCE" ? button.getString("Label") : "")}}} },${JSON.stringify(closed)}]} />`,
  id: "mydevstudio-catalog-1020-4515",
  imports: ['import { PublicJobListings } from "@shared/ui/sections/jobs-and-career";'],
  metadata: { nestable: true },
};
