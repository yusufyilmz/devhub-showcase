// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5297
// source=packages/ui-v2/src/navigation/language-selector/LanguageSelector.tsx
// component=LanguageSelector

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const disabled = instance.getEnum("State", {
  Closed: false,
  Disabled: true,
  Open: false,
  "Open Focus": false,
});

export default {
  example: figma.code`<LanguageSelector${renderProp("disabled", disabled)} label=${instance.getString("Label")} value=${instance.getString("Value")} options={options} />`,
  id: "mydevstudio-v2-language-selector",
  imports: ['import { LanguageSelector } from "@shared/ui-v2/language-selector";'],
  metadata: { nestable: true },
};
