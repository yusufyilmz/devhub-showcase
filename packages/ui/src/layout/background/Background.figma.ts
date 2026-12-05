// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=398-8978
// source=packages/ui/src/layout/background/Background.tsx
// component=Background

import figma from "figma";

const instance = figma.selectedInstance;
const effect = instance.getEnum("effect", { aurora: "aurora", none: "" });
const variant = instance.getEnum("variant", {
  card: "card",
  default: "",
  muted: "muted",
  transparent: "transparent",
});
const effectProp = effect ? ` effect="${effect}"` : "";
const variantProp = variant ? ` variant="${variant}"` : "";

export default {
  example: figma.code`<Background${effectProp}${variantProp}>
  {children}
</Background>`,
  id: "mydevstudio-background",
  imports: ['import { Background } from "@shared/ui/layout";'],
  metadata: { nestable: true },
};
