// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4069
// source=packages/ui/src/actions/toggle-button/ToggleButton.tsx
// component=ToggleButton

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const selected = instance.getEnum("selected", { false: undefined, true: true });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ToggleButton${renderProp("label", label)}${renderProp("selected", selected)} />`,
  id: "mydevstudio-toggle-button",
  imports: ['import { ToggleButton } from "@shared/ui/toggle-button";'],
};
