// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-19147
// source=packages/ui/src/forms/product-option-selector/ProductOption.tsx
// component=ProductOption

import figma from "figma";

const instance = figma.selectedInstance;
const swatch = instance.getEnum("style", { pill: undefined, swatch: "tomato" });
const checked = instance.getEnum("state", {
  default: undefined,
  focused: undefined,
  selected: true,
  unavailable: undefined,
});
const disabled = instance.getEnum("state", {
  default: undefined,
  focused: undefined,
  selected: undefined,
  unavailable: true,
});
const label = instance.getString("Option label");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ProductOption label="${label}" name="colour" value="option"${renderProp("swatch", swatch)}${renderProp("checked", checked)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-product-option",
  imports: ['import { ProductOption } from "@shared/ui/product-option-selector";'],
};
