// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3936-126553
// source=public-packages/ui/src/effects/marquee/Marquee.tsx
// component=Marquee

import figma from "figma";

import { cardTemplate } from "../../cards/card/Card.figma.helpers";
import { withTemplate } from "../../utils/nested-example.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<Marquee label="Featured items">${renderLayers(slotLayers(instance, "Items"), withTemplate(cardTemplate))}</Marquee>`,
  id: "mydevstudio-marquee",
  imports: ['import { Marquee } from "@mydevstudio/ui/marquee";'],
  metadata: { nestable: true },
};
