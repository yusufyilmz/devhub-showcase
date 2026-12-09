// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=342-12457
// source=packages/ui/src/sections/tasks-and-productivity/dashboard-summary/MetricTile.tsx
// component=MetricTile

import figma from "figma";

const instance = figma.selectedInstance;

const props = {
  label: instance.getString("Label"),
  layout: instance.getEnum("Layout", { Narrow: "narrow", Wide: "wide" }),
  period: instance.getBoolean("Show period") ? instance.getString("Period") : undefined,
  value: instance.getString("Value"),
};

export default {
  example: figma.code`<MetricTile {...${JSON.stringify(props)}} />`,
  id: "mydevstudio-sections-metric-tile",
  imports: ['import { MetricTile } from "@shared/ui/sections/tasks-and-productivity";'],
  metadata: { nestable: true },
};
