// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4069
// source=packages/ui-v2/src/actions/toggle-button/ToggleButton.tsx
// component=ToggleButton

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const selected = instance.getEnum("selected", { false: false, true: true });

export default {
  example: figma.code`<ToggleButton${renderProp("selected", selected)}>${instance.getString("Label")}</ToggleButton>`,
  id: "mydevstudio-v2-toggle-button",
  imports: ['import { ToggleButton } from "@shared/ui-v2/toggle-button";'],
  metadata: { nestable: true },
};
