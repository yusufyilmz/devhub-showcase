// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-19147
// source=public-packages/ui/src/forms/option-selector/OptionSelectorOption.tsx
// component=OptionSelectorOption

import figma from "figma";

const instance = figma.selectedInstance;
const style = instance.getEnum("style", { pill: undefined, swatch: "swatch" });
const state = instance.getPropertyValue("state");
const label = instance.getString("Option label");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<OptionSelectorOption${renderProp("label", label)} name="colour"${renderProp("value", label.toLowerCase())}${renderProp("defaultChecked", state === "selected" ? true : undefined)}${renderProp("disabled", state === "unavailable" ? true : undefined)}${renderProp("swatch", style === "swatch" ? "#ea6852" : undefined)} />`,
  id: "mydevstudio-v2-product-option",
  imports: ['import { OptionSelectorOption } from "@mydevstudio/ui/option-selector";'],
};
