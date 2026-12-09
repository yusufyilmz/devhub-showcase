// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4109
// source=packages/ui/src/forms/radio-button/RadioButton.tsx
// component=RadioButton

import figma from "figma";

const instance = figma.selectedInstance;
const defaultChecked = instance.getEnum("state", {
  checked: true,
  disabled: undefined,
  unchecked: undefined,
});
const disabled = instance.getEnum("state", {
  checked: undefined,
  disabled: true,
  unchecked: undefined,
});
const label = instance.getString("Label");
const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<RadioButton${renderProp("label", label)} name="visibility"${renderProp("value", value)}${renderProp("defaultChecked", defaultChecked)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-radio-button",
  imports: ['import { RadioButton } from "@shared/ui/radio-button";'],
};
