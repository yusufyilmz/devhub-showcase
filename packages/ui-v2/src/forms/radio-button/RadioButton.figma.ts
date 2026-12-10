// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4109
// source=packages/ui-v2/src/forms/radio-button/RadioButton.tsx
// component=RadioButton

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const state = instance.getPropertyValue("state");
const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<RadioButton${renderProp("name", "visibility")}${renderProp("value", value)}${renderProp("label", label)}${renderProp("isChecked", state === "checked" ? true : undefined)}${renderProp("disabled", state === "disabled" || undefined)} />`,
  id: "mydevstudio-v2-radio-button",
  imports: ['import { RadioButton } from "@shared/ui-v2/radio-button";'],
  metadata: { nestable: true },
};
