// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2317
// source=public-packages/ui/src/forms/checkbox/Checkbox.tsx
// component=Checkbox

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getPropertyValue("state");
const disabled = instance.getEnum("disabled", { false: undefined, true: true });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Checkbox aria-label="Accept terms and conditions"${renderProp("defaultChecked", state === "checked" ? true : undefined)}${renderProp("checked", state === "indeterminate" ? "indeterminate" : undefined)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-v2-checkbox",
  imports: ['import { Checkbox } from "@mydevstudio/ui/checkbox";'],
};
