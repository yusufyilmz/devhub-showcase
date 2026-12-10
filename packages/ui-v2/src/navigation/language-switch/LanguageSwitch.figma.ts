// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19726
// source=packages/ui-v2/src/navigation/language-switch/LanguageSwitch.tsx
// component=LanguageSwitch

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const locale = instance.getEnum("locale", { en: "en", tr: "tr" });

export default {
  example: figma.code`<LanguageSwitch${renderProp("defaultValue", locale)} />`,
  id: "mydevstudio-v2-language-switch",
  imports: ['import { LanguageSwitch } from "@shared/ui-v2/language-switch";'],
  metadata: { nestable: true },
};
