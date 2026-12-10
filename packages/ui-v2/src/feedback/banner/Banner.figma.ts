// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=727-19530
// source=packages/ui-v2/src/feedback/banner/Banner.tsx
// component=Banner

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const tone = instance.getEnum("tone", {
  default: "default",
  error: "error",
  info: "info",
  success: "success",
});

export default {
  example: figma.code`<Banner${renderProp("tone", tone)}>${instance.getString("Message#727:98")}</Banner>`,
  id: "mydevstudio-v2-banner",
  imports: ['import { Banner } from "@shared/ui-v2/banner";'],
  metadata: { nestable: true },
};
