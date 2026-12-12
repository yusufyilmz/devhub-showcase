// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3888
// source=packages/ui/src/forms/radio-button/RadioButton.tsx
// component=RadioButton

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label#232:12");
const state = instance.getPropertyValue("state");
const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<RadioButton${renderProp("name", "visibility")}${renderProp("value", value)}${renderProp("label", label)}${renderProp("defaultChecked", state === "checked" ? true : undefined)}${renderProp("disabled", state === "disabled" || undefined)} />`,
  id: "mydevstudio-v2-radio-group-item",
  imports: ['import { RadioButton } from "@shared/ui/radio-button";'],
  metadata: { nestable: true, props: { selected: state === "checked", value } },
};
