// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=864-17254
// source=packages/ui/src/editors/preview/Preview.tsx
// component=PreviewFrame

import figma from "figma";

const instance = figma.selectedInstance;
const device = instance.getEnum("device", { desktop: "desktop", phone: "phone" });
const mode = instance.getEnum("mode", { draft: "draft", live: "live" });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("device", device)}${renderProp("mode", mode)}`;

export default {
  example: figma.code`<PreviewFrame${props} />`,
  id: "mydevstudio-preview-frame",
  imports: ['import { PreviewFrame } from "@shared/ui/editors";'],
};
