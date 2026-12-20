// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-11567
// source=public-packages/ui/src/theme/theme-customizer/ThemeCustomizer.tsx
// component=ThemeCustomizer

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
  example: figma.code`<ThemeCustomizer${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))}${renderProp("viewport", viewport)}${slots} mode={mode} values={overrides} onModeChange={setMode} onValueChange={setOverride} />`,
  id: "mydevstudio-v2-theme-customizer",
  imports: ['import { ThemeCustomizer } from "@mydevstudio/ui/theme-customizer";'],
};
