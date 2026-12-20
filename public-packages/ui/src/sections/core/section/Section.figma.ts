// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2540-1413
// source=public-packages/ui/src/sections/core/section/Section.tsx
// component=Section

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Bleed: "bleed",
  Compact: "compact",
  Contained: "contained",
  Reading: "reading",
});
const cover = instance.getBoolean("Show cover") ? instance.getSlot("Cover") : undefined;

export default {
  example: figma.code`<Section${renderProp("layout", layout)}${cover?.length ? figma.code` cover={<>${cover}</>}` : ""}>{/* SectionContent */}</Section>`,
  id: "mydevstudio-v2-section",
  imports: ['import { Section } from "@mydevstudio/ui/section";'],
  metadata: { nestable: true },
};
