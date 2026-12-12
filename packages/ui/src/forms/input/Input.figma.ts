// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2228
// source=packages/ui/src/forms/input/Input.tsx
// component=Input

import figma from "figma";

const instance = figma.selectedInstance;
const text = instance.getString("Text");
const state = instance.getPropertyValue("state");
const size = instance.getPropertyValue("size");
const { renderProp } = figma.helpers.react;
const hasValue = state === "filled" || state === "focused" || state === "invalid";
const icon = instance.getBoolean("Show leading icon") ? " leadingIcon={icon}" : "";

export default {
  example: figma.code`<Input${renderProp("aria-label", text)}${renderProp("aria-invalid", state === "invalid" || undefined)}${renderProp("disabled", state === "disabled" || undefined)}${renderProp("density", size === "comfortable" ? "comfortable" : undefined)}${renderProp("size", size === "portfolio" ? "portfolio" : undefined)}${renderProp(hasValue ? "defaultValue" : "placeholder", text)}${icon} />`,
  id: "mydevstudio-v2-input",
  imports: ['import { Input } from "@shared/ui/input";'],
  metadata: { nestable: true },
};
