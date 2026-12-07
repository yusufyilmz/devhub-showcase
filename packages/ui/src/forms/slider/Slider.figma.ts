// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=216-2742
// source=packages/ui/src/forms/slider/slider.tsx
// component=Slider

import figma from "figma";

const instance = figma.selectedInstance;
const orientation = instance.getEnum("orientation", {
  horizontal: "horizontal",
  vertical: "vertical",
});
const value = instance.getEnum("type", { range: "[25, 75]", single: "[50]" });
const disabled = instance.getEnum("state", { disabled: true, enabled: undefined });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Slider defaultValue={${value}}${renderProp("orientation", orientation)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-slider",
  imports: ['import { Slider } from "@shared/ui/slider";'],
};
