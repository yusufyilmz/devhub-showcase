// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=359-16902
// source=packages/ui/src/sections/help-and-reference/quickstart/TerminalStep.tsx
// component=TerminalStep

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  command: instance.getString("Command"),
  detail: instance.getString("Detail"),
  number: instance.getString("Number"),
  showCopy: instance.getBoolean("Show copy (proposal)"),
  title: instance.getString("Step"),
};

export default {
  example: figma.code`<ol><TerminalStep {...${JSON.stringify(props, null, 2)}} /></ol>`,
  id: "mydevstudio-sections-terminal-step",
  imports: ['import { TerminalStep } from "@shared/ui/sections/help-and-reference";'],
  metadata: { nestable: true },
};
