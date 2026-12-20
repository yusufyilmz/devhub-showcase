// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-732
// source=public-packages/ui/src/cards/hover-overlay-card/HoverOverlayCard.tsx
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
  example: figma.code`<HoverOverlayCard${renderProp("state", state)}${renderProp("media", media)}${renderProp("title", instance.getString("title"))}${renderProp("description", instance.getString("description"))} />`,
  id: "mydevstudio-v2-hover-overlay-card",
  imports: ['import { HoverOverlayCard } from "@mydevstudio/ui/hover-overlay-card";'],
  metadata: { nestable: false },
};
