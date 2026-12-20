// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3425-37260
// source=public-packages/ui/src/actions/toolbar/Toolbar.tsx
// component=Toolbar

import figma from "figma";

import { buttonSlot } from "../button/ButtonSlot.figma.helpers";

const items = buttonSlot(figma.selectedInstance, "Items");

export default {
  example: figma.code`<Toolbar>${items}</Toolbar>`,
  id: "mydevstudio-v2-toolbar",
  imports: ['import { Toolbar } from "@mydevstudio/ui/toolbar";'],
  metadata: { nestable: true },
};
