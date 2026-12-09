// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3888
// source=packages/ui/src/forms/radio-group/radio-group.tsx
// component=RadioGroupItem

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getPropertyValue("state");
const label = instance.getString("Label");
const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Label><RadioGroupItem${renderProp("value", value)}${renderProp("disabled", state === "disabled" || undefined)} />{${JSON.stringify(label)}}</Label>`,
  id: "mydevstudio-radio-group-item",
  imports: [
    'import { Label } from "@shared/ui/label";',
    'import { RadioGroupItem } from "@shared/ui/radio-group";',
  ],
  metadata: { nestable: true, props: { selected: state === "checked", value } },
};
