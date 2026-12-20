// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2228
// source=public-packages/ui/src/forms/input/input.tsx
// component=Input

import figma from "figma";

const instance = figma.selectedInstance;
const text = instance.getString("Text");
const state = instance.getPropertyValue("state");
const size = instance.getPropertyValue("size");
const density = instance.getPropertyValue("density");
const textarea = instance.getPropertyValue("type") === "textarea";
const { renderProp } = figma.helpers.react;
const hasValue = state === "filled" || state === "focused" || state === "invalid";
const icon = instance.getBoolean("Show leading icon") ? " icon={icon}" : "";

export default {
  example: figma.code`<Input${renderProp("textarea", textarea || undefined)}${renderProp("aria-label", text)}${renderProp("aria-invalid", state === "invalid" || undefined)}${renderProp("disabled", state === "disabled" || undefined)}${renderProp("density", density === "comfortable" ? "comfortable" : undefined)}${renderProp("size", size === "lg" ? "lg" : undefined)}${renderProp(hasValue ? "defaultValue" : "placeholder", text)}${icon} />`,
  id: "mydevstudio-v2-input",
  imports: ['import { Input } from "@mydevstudio/ui/input";'],
  metadata: { nestable: true },
};
