// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-19172
// source=packages/ui/src/forms/product-option-selector/ProductOptionSelector.tsx
// component=ProductOptionSelector

import figma from "figma";

const instance = figma.selectedInstance;
const variant = instance.getEnum("style", { pills: "pills", swatches: "swatches" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ProductOptionSelector label="Colour" description="Choose a variant" options={options}${renderProp("variant", variant)} />`,
  id: "mydevstudio-product-option-selector",
  imports: ['import { ProductOptionSelector } from "@shared/ui/product-option-selector";'],
};
