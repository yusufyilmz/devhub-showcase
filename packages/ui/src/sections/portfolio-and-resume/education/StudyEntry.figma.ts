// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=344-13235
// source=packages/ui/src/sections/portfolio-and-resume/education/StudyEntry.tsx
// component=StudyEntry

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  layout: instance.getEnum("Layout", { Narrow: "narrow", Wide: "wide" }),
  period: instance.getString("Period"),
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<StudyEntry {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-study-entry",
  imports: ['import { StudyEntry } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
