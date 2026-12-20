// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3936-126553
// source=shared/ui/src/effects/marquee/Marquee.tsx
// component=Marquee

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<Marquee label="Featured items">${instance.getSlot("Items")}</Marquee>`,
  id: "mydevstudio-marquee",
  imports: ['import { Marquee } from "@mydevstudio/ui/marquee";'],
  metadata: { nestable: true },
};
