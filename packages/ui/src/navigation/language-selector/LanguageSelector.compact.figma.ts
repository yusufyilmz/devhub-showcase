// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19727
// source=packages/ui/src/navigation/language-selector/LanguageSelector.tsx
// component=LanguageSelector

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const locale = instance.getEnum("locale", { en: "en", tr: "tr" });

export default {
  example: figma.code`<LanguageSelector presentation="compact" options={options}${renderProp("defaultValue", locale)} />`,
  id: "mydevstudio-v2-language-switch",
  imports: ['import { LanguageSelector } from "@shared/ui/language-selector";'],
  metadata: { nestable: true },
};
