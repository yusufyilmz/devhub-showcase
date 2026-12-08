// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-19172
// source=packages/ui/src/forms/product-option-selector/ProductOptionSelector.tsx
// component=ProductOptionSelector

import figma from "figma";

const instance = figma.selectedInstance;
const variant = instance.getEnum("style", { pills: "pills", swatches: "swatches" });
const label = instance.getString("Group label");
const description = instance.getString("Instructions");
const options = instance
  .findConnectedInstances((option) => option.codeConnectId() === "mydevstudio-product-option", {
    traverseInstances: true,
  })
  .flatMap((option) => {
    const props = option.executeTemplate().metadata.props;
    return props ? [props] : [];
  });
const selected = options.find((option) => option.selected)?.value;
const { renderProp } = figma.helpers.react;

const optionCode = options.map((option) => {
  const value = JSON.stringify(option.value);
  const label = JSON.stringify(option.label);
  const swatch = variant === "swatches" ? `, swatch: swatchColors[${value}]` : "";
  const disabled = option.disabled ? ", disabled: true" : "";
  return `{ value: ${value}, label: ${label}${swatch}${disabled} }`;
});
const optionList = optionCode.length ? `[${optionCode.join(", ")}]` : "options";

export default {
  example: figma.code`<ProductOptionSelector${renderProp("label", label)}${renderProp("description", description)} options={${optionList}}${renderProp("defaultValue", selected)}${renderProp("variant", variant)} />`,
  id: "mydevstudio-product-option-selector",
  imports: ['import { ProductOptionSelector } from "@shared/ui/product-option-selector";'],
};
