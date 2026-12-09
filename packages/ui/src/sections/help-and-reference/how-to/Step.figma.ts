// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=343-12453
// source=packages/ui/src/sections/help-and-reference/how-to/Step.tsx
// component=Step

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  number: instance.getString("Number"),
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<ol><Step {...${JSON.stringify(props, null, 2)}} /></ol>`,
  id: "mydevstudio-sections-step",
  imports: ['import { Step } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
