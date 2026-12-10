// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-732
// source=packages/ui-v2/src/cards/hover-overlay-card/HoverOverlayCard.tsx
// component=HoverOverlayCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  default: "default",
  hover: "hover",
});
const media = instance.getEnum("Media", {
  single: "single",
  two: "two",
});

export default {
  example: figma.code`<HoverOverlayCard${renderProp("state", state)}${renderProp("media", media)} title=${instance.getString("title#136:30")} description=${instance.getString("description#136:33")} />`,
  id: "mydevstudio-v2-hover-overlay-card",
  imports: ['import { HoverOverlayCard } from "@shared/ui-v2/hover-overlay-card";'],
  metadata: { nestable: false },
};
