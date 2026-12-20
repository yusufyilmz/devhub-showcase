// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18931
// source=public-packages/ui/src/cards/metric-card/MetricCard.tsx
// component=MetricCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const view = instance.getEnum("view", {
  compact: "compact",
  regular: "regular",
});
const trend = instance.getEnum("trend", {
  down: "down",
  flat: "flat",
  up: "up",
});

export default {
  example: figma.code`<MetricCard${renderProp("view", view)}${renderProp("trend", trend)}${renderProp("label", instance.getString("Label"))}${renderProp("value", instance.getString("Value"))} />`,
  id: "mydevstudio-v2-metric-card",
  imports: ['import { MetricCard } from "@mydevstudio/ui/metric-card";'],
  metadata: { nestable: true },
};
