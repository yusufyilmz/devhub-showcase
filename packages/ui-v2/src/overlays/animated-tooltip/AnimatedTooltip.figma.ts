// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=241-4911
// source=packages/ui-v2/src/overlays/animated-tooltip/AnimatedTooltip.tsx
// component=AnimatedTooltip

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const placement =
  instance.getEnum("placement", { bottom: "bottom", left: "left", right: "right", top: "top" }) ??
  "top";
const behavior =
  instance.getEnum("behavior", {
    anchored: "anchored",
    disabled: "disabled",
    "tracks pointer": "tracks pointer",
  }) ?? "anchored";
const arrow = instance.getEnum("arrow", { false: "false", true: "true" }) !== "false";
const content = instance.getString("Label#241:0");

export default {
  example: figma.code`<AnimatedTooltip${renderProp("content", content)}${renderProp("placement", placement)}${renderProp("arrow", arrow)}${renderProp("followPointer", behavior === "tracks pointer")}${renderProp("disabled", behavior === "disabled")}>
  <Button variant="outline">Preview</Button>
</AnimatedTooltip>`,
  id: "mydevstudio-v2-animated-tooltip",
  imports: [
    'import { AnimatedTooltip } from "@shared/ui-v2/animated-tooltip";',
    'import { Button } from "@shared/ui-v2/button";',
  ],
  metadata: { nestable: false },
};
