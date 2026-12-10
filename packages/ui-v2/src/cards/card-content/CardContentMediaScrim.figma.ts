// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2655-2812
// source=packages/ui-v2/src/cards/card-content/CardContent.tsx
// component=CardContent

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const overlay = instance.getEnum("overlay", {
  gradient: "gradient",
  heavy: "heavy",
  light: "light",
  medium: "medium",
  none: "none",
});

export default {
  example: figma.code`<CardContent layout="overlay"${renderProp("overlay", overlay)} />`,
  id: "mydevstudio-v2-card-content-media-scrim",
  imports: ['import { CardContent } from "@shared/ui-v2/card-content";'],
  metadata: { nestable: true },
};
