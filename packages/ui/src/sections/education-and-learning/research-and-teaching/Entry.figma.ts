// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2012-989
// source=packages/ui/src/sections/education-and-learning/research-and-teaching/Entry.tsx
// component=Entry

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  details: instance.getString("Details"),
  showTerm: instance.getBoolean("Show term"),
  term: instance.getString("Term"),
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<Entry {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-research-entry",
  imports: ['import { Entry } from "@shared/ui/sections/education-and-learning";'],
  metadata: { nestable: true },
};
