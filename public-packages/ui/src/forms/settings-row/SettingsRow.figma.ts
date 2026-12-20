// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1334-2390
// source=public-packages/ui/src/forms/settings-row/SettingsRow.tsx
// component=SettingsRow

import figma from "figma";

const instance = figma.selectedInstance;
const control = instance.getEnum("Control", { Information: "information", Switch: "switch" });
const title = instance.getString("Title");
const description = instance.getString("Description");
const showDescription = instance.getBoolean("Show description");
const iconSwap = instance.getBoolean("Show icon") ? instance.getInstanceSwap("Icon") : undefined;
const icon = iconSwap?.type === "INSTANCE" ? iconSwap.executeTemplate().example : undefined;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<SettingsRow${renderProp("title", title)}${renderProp("description", showDescription ? description : undefined)}${icon ? figma.code` icon={${icon}}` : undefined}${renderProp("variant", control)}${control === "switch" ? " defaultChecked" : ""} />`,
  id: "mydevstudio-v2-settings-row",
  imports: ['import { SettingsRow } from "@mydevstudio/ui/settings-row";'],
};
