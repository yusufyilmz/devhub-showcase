// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=727-19530
// source=public-packages/ui/src/feedback/banner/Banner.tsx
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
  example: figma.code`<Banner${renderProp("tone", tone)}>${instance.getString("Message")}</Banner>`,
  id: "mydevstudio-v2-banner",
  imports: ['import { Banner } from "@mydevstudio/ui/banner";'],
  metadata: { nestable: true },
};
