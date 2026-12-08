// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1334-2646
// source=packages/ui/src/actions/selection-action-bar/SelectionActionBar.tsx
// component=SelectionActionBar

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getString("Title");
const detail = instance.getBoolean("Show detail") ? instance.getString("Detail") : undefined;
const layout = instance.getEnum("Layout", { Inline: "inline", Stacked: "stacked" });
const icon = instance.getInstanceSwap("Icon");
const iconCode = icon?.type === "INSTANCE" ? icon.executeTemplate().example : undefined;
const action = instance.getBoolean("Show action")
  ? instance.findInstance("Alternative action")
  : undefined;
const actionCode = action?.type === "INSTANCE" ? action.executeTemplate().example : undefined;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<SelectionActionBar${renderProp("title", title)}${renderProp("detail", detail)}${renderProp("layout", layout)}${iconCode ? figma.code` icon={${iconCode}}` : undefined}${actionCode ? figma.code` action={${actionCode}}` : undefined} />`,
  id: "mydevstudio-selection-action-bar",
  imports: ['import { SelectionActionBar } from "@shared/ui/actions";'],
};
