// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2540-1367
// source=packages/ui-v2/src/actions/action-group/ActionGroup.tsx
// component=ActionGroup

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", { Inline: "inline", Stacked: "stacked" });
const swap = (name: string, enabled = true) => {
  const handle = enabled ? instance.getInstanceSwap(name) : undefined;
  return handle?.type === "INSTANCE" ? handle.executeTemplate().example : undefined;
};
const primary = swap("Primary action");
const secondary = swap("Secondary action", instance.getBoolean("Show secondary"));

export default {
  example: figma.code`<ActionGroup${renderProp("aria-label", "Project actions")}${renderProp("layout", layout)}>${primary}${secondary}</ActionGroup>`,
  id: "mydevstudio-v2-action-group",
  imports: ['import { ActionGroup } from "@shared/ui-v2/action-group";'],
  metadata: { nestable: true },
};
