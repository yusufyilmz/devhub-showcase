// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=398-8978
// source=packages/ui/src/layout/background/Background.tsx
// component=Background

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const effect = instance.getEnum("effect", { aurora: "aurora", none: undefined });
const variant = instance.getEnum("variant", {
  card: "card",
  default: "default",
  muted: "muted",
  transparent: "transparent",
});
export default {
  example: figma.code`<Background${renderProp("effect", effect)}${renderProp("variant", variant)} />`,
  id: "mydevstudio-background",
  imports: ['import { Background } from "@shared/ui/layout";'],
  metadata: { nestable: true },
};
