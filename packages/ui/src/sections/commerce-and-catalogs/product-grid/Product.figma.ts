// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=374-9360
// source=packages/ui/src/sections/commerce-and-catalogs/product-grid/Product.tsx
// component=Product

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.findText("Product name");
const price = instance.findText("Price");
const props = {
  price: price.type === "TEXT" ? price.textContent : "",
  title: title.type === "TEXT" ? title.textContent : "",
};

export default {
  example: figma.code`<Product {...${JSON.stringify(props)}} image={image} />`,
  id: "mydevstudio-sections-shop-items-product",
  imports: ['import { Product } from "@shared/ui/sections/commerce-and-catalogs";'],
  metadata: { nestable: true },
};
