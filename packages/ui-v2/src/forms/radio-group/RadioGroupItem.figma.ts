// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3888
// source=packages/ui-v2/src/forms/radio-group/RadioGroup.tsx
// component=RadioGroupItem

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const state = instance.getPropertyValue("state");
const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Label htmlFor="${value}"><RadioGroupItem id="${value}"${renderProp("value", value)}${renderProp("disabled", state === "disabled" || undefined)} />{${JSON.stringify(label)}}</Label>`,
  id: "mydevstudio-v2-radio-group-item",
  imports: [
    'import { Label } from "@shared/ui-v2/label";',
    'import { RadioGroupItem } from "@shared/ui-v2/radio-group";',
  ],
  metadata: { nestable: true, props: { selected: state === "checked", value } },
};
