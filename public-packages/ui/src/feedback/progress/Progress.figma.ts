// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=216-2728
// source=public-packages/ui/src/feedback/progress/Progress.tsx
// component=Progress

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getPropertyValue("variant");
const count = instance.getEnum("count", { "2": 2, "3": 3, "4": 4, "5": 5 });
const active = instance.getEnum("active", { "1": 1, "2": 2, "3": 3, "4": 4, "5": 5 });
const value = instance.getEnum("value", {
  "0": 0,
  "25": 25,
  "50": 50,
  "75": 75,
  "100": 100,
});
const indeterminate = instance.getEnum("indeterminate", {
  animated: "animated",
  none: undefined,
  static: "static",
});

export default {
  example:
    variant === "segments"
      ? figma.code`<Progress variant="segments"${renderProp("count", count)}${renderProp("active", active)} />`
      : figma.code`<Progress label="Progress"${renderProp("value", indeterminate ? undefined : value)}${renderProp("indeterminate", indeterminate)} />`,
  id: "mydevstudio-v2-progress",
  imports: ['import { Progress } from "@mydevstudio/ui/progress";'],
  metadata: { nestable: true },
};
