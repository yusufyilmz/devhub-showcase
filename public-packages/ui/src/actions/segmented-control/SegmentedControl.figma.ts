// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=795-13575
// source=public-packages/ui/src/actions/segmented-control/SegmentedControl.tsx
// component=SegmentedControl

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp, renderPropValue } = figma.helpers.react;
const presentation = instance.getEnum("presentation", {
  segmented: "segmented",
  "toggle-group": "toggle-group",
});
const selected = instance.getEnum("Selection", {
  all: "all",
  center: "center",
  drafts: "drafts",
  left: "left",
  published: "published",
  right: "right",
});
const disabled = instance.getEnum("Disabled", { false: false, true: true });
const toggleGroup = presentation === "toggle-group";
const option = (layer: string, value: string, fallback: string) => {
  const item = instance.findInstance(layer);
  const label = item.type === "INSTANCE" ? item.getString("Label") : fallback;
  return figma.code`{ value: ${renderPropValue(value)}, label: ${renderPropValue(label)} }`;
};
const options = toggleGroup
  ? figma.code`[${option("Option / Left", "left", "Left")}, ${option("Option / Center", "center", "Center")}, ${option("Option / Right", "right", "Right")}]`
  : figma.code`[{ value: "all", label: "All" }, { value: "drafts", label: "Drafts" }, { value: "published", label: "Published" }]`;

export default {
  example: figma.code`<SegmentedControl${renderProp("presentation", presentation)}${renderProp("aria-label", toggleGroup ? "Alignment" : "Show")}${renderProp("defaultValue", selected)}${renderProp("disabled", disabled)} options={${options}} />`,
  id: "mydevstudio-v2-toggle-group",
  imports: ['import { SegmentedControl } from "@mydevstudio/ui/segmented-control";'],
  metadata: { nestable: false },
};
