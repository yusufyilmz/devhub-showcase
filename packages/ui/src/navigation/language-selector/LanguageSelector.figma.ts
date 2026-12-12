// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5297
// source=packages/ui/src/navigation/language-selector/LanguageSelector.tsx
// component=LanguageSelector

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const label = instance.getString("Label#709:4");
const presentation = instance.getEnum("presentation", { compact: "compact", field: "field" });
const locale = instance.getEnum("locale", {
  custom: instance.getString("Value#709:0"),
  en: "en",
  tr: "tr",
});
const disabled = instance.getEnum("State", {
  Closed: false,
  Disabled: true,
  Open: false,
  "Open Focus": false,
});

export default {
  example: figma.code`<LanguageSelector${renderProp("presentation", presentation)}${renderProp("disabled", disabled)}${renderProp("label", label)}${renderProp("value", locale)} options={options} />`,
  id: "mydevstudio-v2-language-selector",
  imports: ['import { LanguageSelector } from "@shared/ui/language-selector";'],
  metadata: { nestable: true },
};
