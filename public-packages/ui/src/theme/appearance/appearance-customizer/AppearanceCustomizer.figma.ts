// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-11567
// source=public-packages/ui/src/theme/appearance/appearance-customizer/AppearanceCustomizer.tsx
// component=AppearanceCustomizer

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Layout", { Compact: "compact", Wide: "wide" });
const slots = [
  ["Show Preview", "preview", "preview"],
  ["Show component samples", "samples", "samples"],
  ["Show Code Toggle", "codeControl", "codeToggle"],
  ["Show Code", "code", "code"],
  ["Show Reset", "onReset", "resetAppearance"],
]
  .flatMap(([property, prop, value]) =>
    instance.getBoolean(property) ? [` ${prop}={${value}}`] : [],
  )
  .join("");

export default {
  example: figma.code`<AppearanceCustomizer${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))}${renderProp("viewport", viewport)}${slots} mode={mode} values={overrides} onModeChange={setMode} onValueChange={setOverride} />`,
  id: "mystudio-v2-theme-customizer",
  imports: ['import { AppearanceCustomizer } from "@mystudio/ui/theme-customizer";'],
};
