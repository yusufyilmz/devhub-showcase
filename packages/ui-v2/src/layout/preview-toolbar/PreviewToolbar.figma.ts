// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-24356
// source=packages/ui-v2/src/layout/preview-toolbar/PreviewToolbar.tsx
// component=PreviewToolbar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const device = instance.getEnum("Device", { Desktop: "desktop", Phone: "phone" });
const appearance = instance.getEnum("Appearance", { Dark: "dark", Light: "light" });

export default {
  example: figma.code`<PreviewToolbar${renderProp("device", device)}${renderProp("appearance", appearance)} onDeviceChange={setDevice} onAppearanceChange={setAppearance} />`,
  id: "mydevstudio-v2-preview-toolbar",
  imports: ['import { PreviewToolbar } from "@shared/ui-v2/preview-toolbar";'],
  metadata: { nestable: true },
};
