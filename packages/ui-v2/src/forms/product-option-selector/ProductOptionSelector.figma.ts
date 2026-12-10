// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-19172
// source=packages/ui-v2/src/forms/product-option-selector/ProductOptionSelector.tsx
// component=ProductOptionSelector

import figma from "figma";

const instance = figma.selectedInstance;
const style = instance.getEnum("style", { pills: "pills", swatches: "swatches" });
const groupLabel = instance.getString("Group label#1539:0");
const instructions = instance.getString("Instructions#1539:3");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ProductOptionSelector${renderProp("label", groupLabel)}${renderProp("description", instructions)}${renderProp("variant", style)} name="colour" defaultValue="tomato" options={[
  { label: "Tomato", value: "tomato", swatch: "#ea6852" },
  { label: "Pea", value: "pea", swatch: "#6cad82" },
  { label: "Lemon", value: "lemon", swatch: "#e8c654" },
]} />`,
  id: "mydevstudio-v2-product-option-selector",
  imports: ['import { ProductOptionSelector } from "@shared/ui-v2/product-option-selector";'],
};
