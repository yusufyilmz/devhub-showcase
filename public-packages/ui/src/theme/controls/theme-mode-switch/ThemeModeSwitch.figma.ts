// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5326
// source=public-packages/ui/src/theme/controls/theme-mode-switch/ThemeModeSwitch.tsx
// component=ThemeModeSwitch

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const mode = instance.getEnum("Mode", {
  Dark: "dark",
  Light: "light",
  System: "system",
});

export default {
  example: figma.code`<ThemeModeSwitch${renderProp("defaultValue", mode)} />`,
  id: "mystudio-v2-theme-mode-switch",
  imports: ['import { ThemeModeSwitch } from "@mystudio/ui/theme-mode-switch";'],
  metadata: { nestable: true },
};
