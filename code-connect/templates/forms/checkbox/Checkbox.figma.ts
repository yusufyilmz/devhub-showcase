// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2317
// source=packages/ui/src/forms/checkbox/checkbox.tsx
// component=Checkbox

import figma from "figma";

const instance = figma.selectedInstance;
const checked = instance.getEnum("state", {
  checked: true,
  indeterminate: "indeterminate",
  unchecked: false,
});
const disabled = instance.getEnum("disabled", { false: undefined, true: true });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Checkbox${renderProp("defaultChecked", checked)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-checkbox",
  imports: ['import { Checkbox } from "@shared/ui/checkbox";'],
};
