// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1344-2880
// source=packages/ui-v2/src/editors/inspector-panel/InspectorPanel.tsx
// component=InspectorPanel

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  Editing: "editing",
  Empty: "empty",
  "Read only": "read-only",
});
const fields = instance.getSlot("Fields");
const actions = instance.getSlot("Actions");
const fieldLabels = ["Headline", "Button label", "Layout", "Visibility"];
const details = fieldLabels.map((label) => {
  const name = instance.getString(`${label} label`);
  const value = instance.getString(`${label} value`);
  return name
    ? figma.code`<div><dt>{${JSON.stringify(name)}}</dt><dd>{${JSON.stringify(value ?? "")}}</dd></div>`
    : "";
});
const fieldProp = fields?.length
  ? figma.code` fields={<>${fields}</>}`
  : state === "read-only"
    ? figma.code` fields={<dl>${details[0]}${details[1]}${details[2]}${details[3]}</dl>}`
    : "";

export default {
  example: figma.code`<InspectorPanel${renderProp("title", instance.getString("Inspector title"))}${renderProp("state", state)}${renderProp("emptyMessage", instance.getString("Empty title"))}${renderProp("status", instance.getString("Status message"))}${fieldProp}${actions?.length ? figma.code` actions={<>${actions}</>}` : ""} />`,
  id: "mydevstudio-v2-inspector-panel",
  imports: ['import { InspectorPanel } from "@shared/ui-v2/inspector-panel";'],
};
