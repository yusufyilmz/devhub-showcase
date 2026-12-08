// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-19147
// source=packages/ui/src/forms/product-option-selector/ProductOption.tsx
// component=ProductOption

import figma from "figma";

const instance = figma.selectedInstance;
const swatch = instance.getPropertyValue("style") === "swatch";
const state = instance.getPropertyValue("state");
const label = instance.getString("Option label");
const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
const selected = state === "selected";
const disabled = state === "unavailable";
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ProductOption${renderProp("label", label)} name="colour"${renderProp("value", value)}${swatch ? figma.code` swatch={swatchColor}` : undefined}${renderProp("defaultChecked", selected || undefined)}${renderProp("disabled", disabled || undefined)} />`,
  id: "mydevstudio-product-option",
  imports: ['import { ProductOption } from "@shared/ui/product-option-selector";'],
  metadata: { nestable: true, props: { disabled, label, selected, value } },
};
