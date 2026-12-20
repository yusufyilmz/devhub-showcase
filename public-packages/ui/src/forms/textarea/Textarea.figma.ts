// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2244
// source=public-packages/ui/src/forms/textarea/Textarea.tsx
// component=Textarea

import figma from "figma";

const instance = figma.selectedInstance;
const text = instance.getString("Text");
const state = instance.getPropertyValue("state");
const size = instance.getPropertyValue("size");
const { renderProp } = figma.helpers.react;
const hasValue = state === "filled" || state === "focused" || state === "invalid";

export default {
  example: figma.code`<Textarea${renderProp("aria-label", text)}${renderProp("aria-invalid", state === "invalid" || undefined)}${renderProp("disabled", state === "disabled" || undefined)}${renderProp("size", size === "portfolio" ? "portfolio" : undefined)}${renderProp(hasValue ? "defaultValue" : "placeholder", text)} />`,
  id: "mydevstudio-v2-textarea",
  imports: ['import { Textarea } from "@mydevstudio/ui/textarea";'],
};
