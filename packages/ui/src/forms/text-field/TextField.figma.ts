// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3869
// source=packages/ui/src/forms/text-field/TextField.tsx
// component=TextField

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getPropertyValue("state");
const label = instance.getString("Label");
const message = instance.getBoolean("Show message") ? instance.getString("Message") : undefined;
const input = instance.findInstance("Input");
const text = input.type === "INSTANCE" ? input.getString("Text") : undefined;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<TextField${renderProp("label", label)}${renderProp(state === "error" ? "defaultValue" : "placeholder", text)}${renderProp("disabled", state === "disabled" || undefined)}${renderProp("state", state === "error" ? "error" : undefined)}${renderProp(state === "error" ? "error" : "helperText", message)} />`,
  id: "mydevstudio-text-field",
  imports: ['import { TextField } from "@shared/ui/text-field";'],
  metadata: { nestable: true, props: { label, message, text } },
};
