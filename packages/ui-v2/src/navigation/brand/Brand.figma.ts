// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5285
// source=packages/ui-v2/src/navigation/brand/Brand.tsx
// component=Brand

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const kind = instance.getEnum("Kind", {
  Mark: "mark",
  Platform: "platform",
  Portfolio: "portfolio",
});

export default {
  example: figma.code`<Brand${renderProp("kind", kind)} href="/">${instance.getString("Label")}</Brand>`,
  id: "mydevstudio-v2-brand",
  imports: ['import { Brand } from "@shared/ui-v2/brand";'],
  metadata: { nestable: true },
};
