// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2935-2666
// source=packages/ui/src/actions/action-group/ActionGroup.tsx
// component=ActionGroup

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", { Inline: "inline", Stacked: "stacked" });
const composition = instance.getEnum("Composition", { Pair: "pair", Slot: "slot" });
const swap = (name: string) => {
  const handle = instance.getInstanceSwap(name);
  return handle?.type === "INSTANCE" ? handle.executeTemplate().example : undefined;
};
const primary = composition === "pair" ? swap("Primary action#3387:0") : undefined;
const secondary =
  composition === "pair" && instance.getBoolean("Show secondary#3387:2")
    ? swap("Secondary action#3387:1")
    : undefined;
const items =
  composition === "pair" ? figma.code`${primary}${secondary}` : instance.getSlot("Items#2935:1");

export default {
  example: figma.code`<ActionGroup${renderProp("aria-label", "Project actions")}${renderProp("layout", layout)}>${items}</ActionGroup>`,
  id: "mydevstudio-v2-action-group",
  imports: ['import { ActionGroup } from "@shared/ui/action-group";'],
  metadata: { nestable: true },
};
