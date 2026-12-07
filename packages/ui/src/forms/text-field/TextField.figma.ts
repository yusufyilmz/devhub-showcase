// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3869
// source=packages/ui/src/forms/text-field/TextField.tsx
// component=TextField

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  default: "default",
  disabled: "disabled",
  error: "error",
});
const label = instance.getString("Label");
const message = instance.getString("Message");
const showMessage = instance.getBoolean("Show message");
const disabled = state === "disabled" ? true : undefined;
const helper = showMessage && state !== "error" ? figma.code` helperText="${message}"` : undefined;
const error = showMessage && state === "error" ? figma.code` error="${message}"` : undefined;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<TextField label="${label}"${helper}${error}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-text-field",
  imports: ['import { TextField } from "@shared/ui/text-field";'],
};
