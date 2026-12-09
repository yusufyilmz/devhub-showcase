// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2244
// source=packages/ui/src/forms/textarea/textarea.tsx
// component=Textarea

import figma from "figma";

const instance = figma.selectedInstance;
const invalid = instance.getEnum("state", {
  default: undefined,
  disabled: undefined,
  filled: undefined,
  focused: undefined,
  invalid: true,
});
const disabled = instance.getEnum("state", {
  default: undefined,
  disabled: true,
  filled: undefined,
  focused: undefined,
  invalid: undefined,
});
const size = instance.getEnum("size", { default: undefined, portfolio: "portfolio" });
const text = instance.getString("Text");
const textProp = instance.getPropertyValue("state") === "filled" ? "defaultValue" : "placeholder";
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Textarea${renderProp("aria-invalid", invalid)}${renderProp("disabled", disabled)}${renderProp("size", size)}${renderProp(textProp, text)} />`,
  id: "mydevstudio-textarea",
  imports: ['import { Textarea } from "@shared/ui/textarea";'],
};
