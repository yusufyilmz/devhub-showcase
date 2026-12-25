// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=3936-126553
// source=public-packages/ui/src/effects/marquee/Marquee.tsx
// component=Marquee

import figma from "figma";

import { withTemplate } from "../../__mocks__/nested-example.figma.helpers";
import { cardTemplate } from "../../cards/card/Card.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<Marquee label="Featured items">${renderLayers(slotLayers(instance, "Items"), withTemplate(cardTemplate))}</Marquee>`,
  id: "mystudio-marquee",
  imports: ['import { Marquee } from "@mystudio/ui/marquee";'],
  metadata: { nestable: true },
};
