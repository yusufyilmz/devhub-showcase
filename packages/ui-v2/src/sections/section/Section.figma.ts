// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2540-1413
// source=packages/ui-v2/src/sections/section/Section.tsx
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
const cover = instance.getBoolean("Show cover#2910:0") ? instance.getSlot("Cover") : undefined;

export default {
  example: figma.code`<Section${renderProp("layout", layout)}${cover?.length ? figma.code` cover={<>${cover}</>}` : ""}>{/* SectionContent */}</Section>`,
  id: "mydevstudio-v2-section",
  imports: ['import { Section } from "@shared/ui-v2/section";'],
  metadata: { nestable: true },
};
