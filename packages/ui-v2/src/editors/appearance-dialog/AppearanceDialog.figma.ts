// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1535-7142
// source=packages/ui-v2/src/editors/appearance-dialog/AppearanceDialog.tsx
// component=AppearanceDialog

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", { Compact: "compact", Wide: "wide" });
const options = instance.findInstance("Appearance options");
const controls =
  options.type === "INSTANCE" && options.hasCodeConnect()
    ? options.executeTemplate().example
    : figma.code`{appearanceOptions}`;

export default {
  example: figma.code`<AppearanceDialog${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))}${renderProp("viewport", viewport)} trigger={trigger} onReset={resetAppearance}>${controls}</AppearanceDialog>`,
  id: "mydevstudio-v2-appearance-dialog",
  imports: ['import { AppearanceDialog } from "@shared/ui-v2/appearance-dialog";'],
};
