// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1334-2390
// source=packages/ui/src/forms/settings-row/SettingsRow.tsx
// component=SettingsRow

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getString("Title");
const description = instance.getBoolean("Show description")
  ? instance.getString("Description")
  : undefined;
const icon = instance.getBoolean("Show icon") ? instance.getInstanceSwap("Icon") : undefined;
const iconCode = icon?.type === "INSTANCE" ? icon.executeTemplate().example : undefined;
const switchRow = instance.getPropertyValue("Control") === "Switch";
const control = switchRow ? instance.findInstance("Setting control") : undefined;
const on = control?.type === "INSTANCE" && control.getPropertyValue("state") === "on";
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<SettingsRow${renderProp("title", title)}${renderProp("description", description)}${iconCode ? figma.code` icon={${iconCode}}` : undefined}${switchRow ? figma.code` variant="switch"${renderProp("defaultChecked", on || undefined)}` : undefined} />`,
  id: "mydevstudio-settings-row",
  imports: ['import { SettingsRow } from "@shared/ui/settings-row";'],
};
