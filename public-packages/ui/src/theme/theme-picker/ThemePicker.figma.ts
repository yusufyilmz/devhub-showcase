// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-6590
// source=public-packages/ui/src/theme/theme-picker/ThemePicker.tsx
// component=ThemePicker

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ThemePicker${renderProp("title", instance.getString("Title"))}${renderProp("description", instance.getString("Description"))} value={theme} onValueChange={setTheme} />`,
  id: "mydevstudio-v2-theme-picker",
  imports: ['import { ThemePicker } from "@mydevstudio/ui/theme-picker";'],
};
