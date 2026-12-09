// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=599-46184
// source=packages/ui/src/sections/portfolio-and-resume/languages/LanguageItem.tsx
// component=LanguageItem

import figma from "figma";

const instance = figma.selectedInstance;
const props = { language: instance.getString("Language"), level: instance.getString("Level") };

export default {
  example: figma.code`<LanguageItem {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-language-item",
  imports: ['import { LanguageItem } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
