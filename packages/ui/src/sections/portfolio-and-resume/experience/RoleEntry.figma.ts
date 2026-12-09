// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=344-14749
// source=packages/ui/src/sections/portfolio-and-resume/experience/RoleEntry.tsx
// component=RoleEntry

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  employer: instance.getString("Employer"),
  layout: instance.getEnum("Layout", { Narrow: "narrow", Wide: "wide" }),
  period: instance.getString("Period"),
  railAbove: instance.getBoolean("Rail above"),
  railBelow: instance.getBoolean("Rail below"),
  role: instance.getString("Role"),
  showEmployer: instance.getBoolean("Show employer"),
};

export default {
  example: figma.code`<RoleEntry {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-role-entry",
  imports: ['import { RoleEntry } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
