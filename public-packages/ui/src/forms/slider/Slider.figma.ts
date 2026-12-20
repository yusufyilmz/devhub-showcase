// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=216-2742
// source=public-packages/ui/src/forms/slider/Slider.tsx
// component=Slider

import figma from "figma";

const instance = figma.selectedInstance;
const orientation = instance.getEnum("orientation", {
  horizontal: "horizontal",
  vertical: "vertical",
});
const type = instance.getEnum("type", { range: true, single: undefined });
const state = instance.getPropertyValue("state");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Slider aria-label="Volume" ${type ? "defaultValue={[20, 80]}" : "defaultValue={[50]}"}${renderProp("orientation", orientation)}${renderProp("disabled", state === "disabled" ? true : undefined)} />`,
  id: "mydevstudio-v2-slider",
  imports: ['import { Slider } from "@mydevstudio/ui/slider";'],
};
