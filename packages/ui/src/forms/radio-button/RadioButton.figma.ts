// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4109
// source=packages/ui/src/forms/radio-button/RadioButton.tsx
// component=RadioButton

import figma from "figma";

const instance = figma.selectedInstance;
const isChecked = instance.getEnum("state", { checked: true, disabled: false, unchecked: false });
const disabled = instance.getEnum("state", {
  checked: undefined,
  disabled: true,
  unchecked: undefined,
});
const label = instance.getString("Label");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<RadioButton label="${label}" name="visibility" value="public"${renderProp("isChecked", isChecked)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-radio-button",
  imports: ['import { RadioButton } from "@shared/ui/radio-button";'],
};
