// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3936-126553
// source=packages/ui/src/effects/marquee/Marquee.tsx
// component=Marquee

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<Marquee label="Featured items">${instance.getSlot("Items#3936:716")}</Marquee>`,
  id: "mydevstudio-marquee",
  imports: ['import { Marquee } from "@shared/ui/marquee";'],
  metadata: { nestable: true },
};
