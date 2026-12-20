// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-24476
// source=public-packages/ui/src/editors/layout-picker/LayoutPicker.tsx
// component=LayoutPicker

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Size", { Compact: "compact", Wide: "wide" });
const confirmation = instance.getEnum("State", { "Choose layout": false, "Confirm move": true });

export default {
  example: figma.code`<LayoutPicker${renderProp("title", instance.getString("Title"))}${renderProp("viewport", viewport)}${confirmation ? renderProp("relocationNotice", instance.getString("Relocation notice")) : ""}${confirmation ? " confirmationActions={confirmationActions}" : ""} options={layoutOptions} value={layout} onValueChange={selectLayout} />`,
  id: "mydevstudio-v2-layout-picker",
  imports: ['import { LayoutPicker } from "@mydevstudio/ui/layout-picker";'],
};
