// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13575
// source=packages/ui-v2/src/actions/toggle-group/ToggleGroup.tsx
// component=ToggleGroup

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const selection = instance.getEnum("Selection", { center: "center", left: "left", right: "right" });
const disabled = instance.getEnum("Disabled", { false: false, true: true });

export default {
  example: figma.code`<ToggleGroup${renderProp("aria-label", "Alignment")}${renderProp("defaultValue", selection)}${renderProp("disabled", disabled)} options={[{ value: "left", label: "Left" }, { value: "center", label: "Center" }, { value: "right", label: "Right" }]} />`,
  id: "mydevstudio-v2-toggle-group",
  imports: ['import { ToggleGroup } from "@shared/ui-v2/toggle-group";'],
  metadata: { nestable: true },
};
