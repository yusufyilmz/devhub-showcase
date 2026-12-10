// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5700
// source=packages/ui-v2/src/overlays/collapsible/Collapsible.tsx
// component=CollapsibleTrigger

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label#248:0");
const content = instance.getString("Content#248:3");

export default {
  example: figma.code`<Collapsible><CollapsibleTrigger>${label}</CollapsibleTrigger><CollapsibleContent>${content}</CollapsibleContent></Collapsible>`,
  id: "mydevstudio-v2-collapsible",
  imports: [
    'import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@shared/ui-v2/collapsible";',
  ],
  metadata: { nestable: true },
};
