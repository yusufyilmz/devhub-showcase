// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-19147
// source=packages/ui-v2/src/forms/product-option/ProductOption.tsx
// component=ProductOption

import figma from "figma";

const instance = figma.selectedInstance;
const style = instance.getEnum("style", { pill: undefined, swatch: "swatch" });
const state = instance.getPropertyValue("state");
const label = instance.getString("Option label#868:28");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ProductOption label="${label}" name="colour" value="${label.toLowerCase()}"${renderProp("defaultChecked", state === "selected" ? true : undefined)}${renderProp("disabled", state === "unavailable" ? true : undefined)}${renderProp("swatch", style === "swatch" ? "#ea6852" : undefined)} />`,
  id: "mydevstudio-v2-product-option",
  imports: ['import { ProductOption } from "@shared/ui-v2/product-option";'],
};
