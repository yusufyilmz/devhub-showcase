// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2540-1413
// source=packages/ui-v2/src/layout/section/Section.tsx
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

export default {
  example: figma.code`<Section${renderProp("layout", layout)}>{/* SectionContent */}</Section>`,
  id: "mydevstudio-v2-section",
  imports: ['import { Section } from "@shared/ui-v2/section";'],
  metadata: { nestable: true },
};
