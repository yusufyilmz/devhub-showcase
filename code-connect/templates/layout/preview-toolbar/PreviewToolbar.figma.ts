// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-24356
// source=packages/ui/src/layout/preview-toolbar/PreviewToolbar.tsx
// component=PreviewToolbar

import figma from "figma";

const instance = figma.selectedInstance;
const device = instance.getEnum("Device", { Desktop: "desktop", Phone: "phone" });
const appearance = instance.getEnum("Appearance", { Dark: "dark", Light: "light" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<PreviewToolbar${renderProp("device", device ?? "desktop")}${renderProp("appearance", appearance ?? "light")} onDeviceChange={selectDevice} onAppearanceChange={selectAppearance} />`,
  id: "mydevstudio-preview-toolbar",
  imports: ['import { PreviewToolbar } from "@shared/ui/layout";'],
};
