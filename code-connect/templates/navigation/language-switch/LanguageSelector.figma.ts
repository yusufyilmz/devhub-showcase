// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5297
// source=packages/ui/src/navigation/language-switch/LanguageSelector.tsx
// component=LanguageSelector

import figma from "figma";

const instance = figma.selectedInstance;
const disabled = instance.getEnum("State", { Closed: undefined, Disabled: true, Open: undefined });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<LanguageSelector label="Language" options={options} value="en"${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-language-selector",
  imports: ['import { LanguageSelector } from "@shared/ui/navigation";'],
};
