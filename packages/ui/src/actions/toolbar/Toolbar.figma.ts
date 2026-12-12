// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3425-37260
// source=packages/ui/src/actions/toolbar/Toolbar.tsx
// component=Toolbar

import figma from "figma";

const items = figma.selectedInstance.getSlot("Items#3425:0");

export default {
  example: figma.code`<Toolbar>${items}</Toolbar>`,
  id: "mydevstudio-v2-toolbar",
  imports: ['import { Toolbar } from "@shared/ui/toolbar";'],
  metadata: { nestable: true },
};
