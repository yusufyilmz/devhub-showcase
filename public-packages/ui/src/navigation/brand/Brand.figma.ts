// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5285
// source=public-packages/ui/src/navigation/brand/Brand.tsx
// component=Brand

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const kind = instance.getEnum("Kind", {
  Mark: "mark",
  Platform: "platform",
  Portfolio: "portfolio",
});

const text = instance.findLayers((layer) => layer.type === "TEXT")[0];
const copy = text?.type === "TEXT" ? text.textContent : undefined;

export default {
  example: figma.code`<Brand${renderProp("kind", kind)}${renderProp(kind === "portfolio" ? "initials" : "label", copy)} href="/" />`,
  id: "mydevstudio-v2-brand",
  imports: ['import { Brand } from "@mydevstudio/ui/brand";'],
  metadata: { nestable: true },
};
