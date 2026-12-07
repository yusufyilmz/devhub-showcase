// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19726
// source=packages/ui/src/navigation/language-switch/language-switch.tsx
// component=LanguageSwitch

import figma from "figma";

const instance = figma.selectedInstance;
const locale = instance.getEnum("locale", { en: "en", tr: "tr" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<LanguageSwitch hrefs={{ en: "/", tr: "/tr" }} label="Language"${renderProp("locale", locale)} />`,
  id: "mydevstudio-language-switch",
  imports: ['import { LanguageSwitch } from "@shared/ui/navigation";'],
};
