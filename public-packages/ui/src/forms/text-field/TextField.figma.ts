// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3869
// source=public-packages/ui/src/forms/text-field/TextField.tsx
// component=TextField

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const message = instance.getString("Message");
const showMessage = instance.getBoolean("Show message");
const state = instance.getPropertyValue("state");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<TextField${renderProp("label", label)}${renderProp("error", state === "error" && showMessage ? message : undefined)}${renderProp("helperText", state !== "error" && showMessage ? message : undefined)}${renderProp("disabled", state === "disabled" || undefined)} />`,
  id: "mydevstudio-v2-text-field",
  imports: ['import { TextField } from "@mydevstudio/ui/text-field";'],
};
