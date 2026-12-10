// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=244-5543
// source=packages/ui-v2/src/feedback/status-indicator/StatusIndicator.tsx
// component=StatusIndicator

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const color = instance.getEnum("color", {
  blue: "blue",
  gray: "gray",
  green: "green",
  red: "red",
});
const mode = instance.getEnum("Mode", {
  decorative: "decorative",
  semantic: "semantic",
});

export default {
  example: figma.code`<StatusIndicator${renderProp("color", color)}${renderProp("mode", mode)}${renderProp("label", instance.getString("Label#727:89"))} />`,
  id: "mydevstudio-v2-status-indicator",
  imports: ['import { StatusIndicator } from "@shared/ui-v2/status-indicator";'],
  metadata: { nestable: true },
};
