// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3888
// source=packages/ui/src/forms/radio-group/radio-group.tsx
// component=RadioGroupItem

import figma from "figma";

const instance = figma.selectedInstance;
const disabled = instance.getEnum("state", {
  checked: undefined,
  disabled: true,
  unchecked: undefined,
});
const label = instance.getString("Label");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<div className="flex items-center gap-2"><RadioGroupItem id="option" value="option"${renderProp("disabled", disabled)} /><Label htmlFor="option">${label}</Label></div>`,
  id: "mydevstudio-radio-group-item",
  imports: [
    'import { Label } from "@shared/ui/label";',
    'import { RadioGroupItem } from "@shared/ui/radio-group";',
  ],
};
