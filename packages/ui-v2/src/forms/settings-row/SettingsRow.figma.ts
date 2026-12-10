// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1334-2390
// source=packages/ui-v2/src/forms/settings-row/SettingsRow.tsx
// component=SettingsRow

import figma from "figma";

const instance = figma.selectedInstance;
const control = instance.getEnum("Control", { Information: "information", Switch: "switch" });
const title = instance.getString("Title#1334:0");
const description = instance.getString("Description#1334:3");
const showDescription = instance.getBoolean("Show description#1334:6");
const showIcon = instance.getBoolean("Show icon#1334:9");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<SettingsRow${renderProp("title", title)}${renderProp("description", showDescription ? description : undefined)}${showIcon ? " icon={<Settings />}" : ""}${renderProp("variant", control)}${control === "switch" ? " defaultChecked" : ""} />`,
  id: "mydevstudio-v2-settings-row",
  imports: [
    'import { SettingsRow } from "@shared/ui-v2/settings-row";',
    'import { Settings } from "lucide-react";',
  ],
};
