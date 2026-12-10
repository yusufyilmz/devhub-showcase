// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=216-2728
// source=packages/ui-v2/src/feedback/progress/Progress.tsx
// component=Progress

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const value = instance.getEnum("value", {
  "0": 0,
  "25": 25,
  "50": 50,
  "75": 75,
  "100": 100,
  indeterminate: undefined,
  "indeterminate-static": undefined,
});
const indeterminate = instance.getEnum("value", {
  "0": undefined,
  "25": undefined,
  "50": undefined,
  "75": undefined,
  "100": undefined,
  indeterminate: "animated",
  "indeterminate-static": "static",
});

export default {
  example: figma.code`<Progress${renderProp("label", "Progress")}${renderProp("value", value)}${renderProp("indeterminate", indeterminate)} />`,
  id: "mydevstudio-v2-progress",
  imports: ['import { Progress } from "@shared/ui-v2/progress";'],
  metadata: { nestable: true },
};
