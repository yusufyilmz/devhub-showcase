// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1334-2646
// source=public-packages/ui/src/actions/selection-action-bar/SelectionActionBar.tsx
// component=SelectionActionBar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", { Inline: "inline", Stacked: "stacked" });
const detail = instance.getBoolean("Show detail") ? instance.getString("Detail") : undefined;
const swap = (name: string, enabled = true) => {
  const handle = enabled ? instance.getInstanceSwap(name) : undefined;
  return handle?.type === "INSTANCE" ? handle.executeTemplate().example : undefined;
};
const icon = swap("Icon");

export default {
  example: figma.code`<SelectionActionBar${renderProp("layout", layout)}${renderProp("title", instance.getString("Title"))}${renderProp("detail", detail)}${icon ? figma.code` icon={${icon}}` : ""} />`,
  id: "mydevstudio-v2-selection-action-bar",
  imports: ['import { SelectionActionBar } from "@mydevstudio/ui/selection-action-bar";'],
  metadata: { nestable: true },
};
