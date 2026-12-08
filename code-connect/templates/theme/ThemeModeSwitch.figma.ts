// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5326
// source=packages/ui/src/theme/theme-mode-switch/ThemeModeSwitch.tsx
// component=ThemeModeSwitch

import figma from "figma";

const instance = figma.selectedInstance;
const mode = instance.getEnum("Mode", { Dark: "dark", Light: "light", System: "system" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ThemeModeSwitch${renderProp("value", mode)} />`,
  id: "mydevstudio-theme-mode-switch",
  imports: ['import { ThemeModeSwitch } from "@shared/ui/theme";'],
};
