// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5285
// source=packages/ui/src/navigation/brand/Brand.tsx
// component=Brand

import figma from "figma";

const instance = figma.selectedInstance;
const kind = instance.getEnum("Kind", {
  Mark: "platform",
  Platform: "platform",
  Portfolio: "portfolio",
});

export default {
  example: figma.code`${kind === "portfolio" ? figma.code`<Wordmark name="Alex Rivera" />` : figma.code`<Brand />`}`,
  id: "mydevstudio-brand",
  imports: ['import { Brand, Wordmark } from "@shared/ui/navigation";'],
};
