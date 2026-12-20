// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=864-17254
// source=public-packages/ui/src/editors/preview-frame/PreviewFrame.tsx
// component=PreviewFrame

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const device = instance.getEnum("device", { desktop: "desktop", phone: "phone" });
const mode = instance.getEnum("mode", { draft: "draft", live: "live" });
const nested = instance.getInstanceSwap("Preview content");
const preview =
  nested?.type === "INSTANCE" && nested.hasCodeConnect()
    ? nested.executeTemplate().example
    : figma.code`{previewContent}`;

export default {
  example: figma.code`<PreviewFrame${renderProp("address", instance.getString("Address"))}${renderProp("footerNote", instance.getString("Footer note"))}${renderProp("device", device)}${renderProp("mode", mode)}>${preview}</PreviewFrame>`,
  id: "mydevstudio-v2-preview-frame",
  imports: ['import { PreviewFrame } from "@mydevstudio/ui/preview-frame";'],
};
