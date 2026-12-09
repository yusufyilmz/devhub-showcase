// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=352-13609
// source=packages/ui/src/sections/portfolio-and-resume/timeline/Milestone.tsx
// component=Milestone

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  emphasis: instance.getEnum("Emphasis", { "Current (proposal)": "current", None: "none" }),
  layout: instance.getEnum("Layout", { Column: "column", Row: "row" }),
  month: instance.getString("Month"),
  period: instance.getString("Period"),
  railAfter: instance.getBoolean("Rail after"),
  showMonth: instance.getBoolean("Show month"),
  title: instance.getString("Milestone"),
};

export default {
  example: figma.code`<Milestone {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-milestone",
  imports: ['import { Milestone } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
