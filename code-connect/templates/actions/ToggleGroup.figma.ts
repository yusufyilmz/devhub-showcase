// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13575
// source=packages/ui/src/actions/toggle-group/ToggleGroup.tsx
// component=ToggleGroup

import figma from "figma";

const instance = figma.selectedInstance;
const selection = instance.getEnum("Selection", { center: "center", left: "left", right: "right" });
const disabled = instance.getEnum("Disabled", { false: undefined, true: true });
const { renderProp } = figma.helpers.react;

function option(label: string, value: string) {
  const item = instance.findInstance(`Option / ${label}`);
  const text = item.type === "INSTANCE" ? item.getString("Label") : label;
  return figma.code`<ToggleGroupItem${renderProp("value", value)}>{${JSON.stringify(text)}}</ToggleGroupItem>`;
}

export default {
  example: figma.code`<ToggleGroup aria-label="Alignment" type="single" variant="outline"${renderProp("defaultValue", selection)}${renderProp("disabled", disabled)}>${option("Left", "left")}${option("Center", "center")}${option("Right", "right")}</ToggleGroup>`,
  id: "mydevstudio-toggle-group",
  imports: ['import { ToggleGroup, ToggleGroupItem } from "@shared/ui/toggle-group";'],
};
