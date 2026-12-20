// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3888
// source=public-packages/ui/src/forms/radio-group/RadioButton.tsx
// component=RadioButton

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const state = instance.getPropertyValue("state");
const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<RadioButton${renderProp("name", "visibility")}${renderProp("value", value)}${renderProp("label", label)}${renderProp("defaultChecked", state === "checked" ? true : undefined)}${renderProp("disabled", state === "disabled" || undefined)} />`,
  id: "mydevstudio-v2-radio-group-item",
  imports: ['import { RadioButton } from "@mydevstudio/ui/radio-button";'],
  metadata: { nestable: true, props: { selected: state === "checked", value } },
};
