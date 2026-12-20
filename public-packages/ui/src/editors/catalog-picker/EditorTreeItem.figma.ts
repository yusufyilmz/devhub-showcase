// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=863-16828
// source=public-packages/ui/src/editors/catalog-picker/EditorTreeItem.tsx
// component=EditorTreeItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  default: "",
  dragging: "dragging",
  focused: "",
  hidden: "hidden",
  locked: "locked",
  selected: "selected",
});
const icon = instance.getInstanceSwap("Section icon");
const action = instance.getInstanceSwap("Action icon");
const showHandle = instance.getBoolean("Show handle");
const iconProp =
  icon?.type === "INSTANCE" && icon.hasCodeConnect()
    ? figma.code` icon={${icon.executeTemplate().example}}`
    : "";
const actionProp =
  action?.type === "INSTANCE" && action.hasCodeConnect()
    ? figma.code` action={{ label: actionLabel, icon: ${action.executeTemplate().example}, onClick: onAction }}`
    : "";

export default {
  example: figma.code`<EditorTreeItem${renderProp("title", instance.getString("Title"))}${renderProp("detail", instance.getString("Detail"))}${state ? ` ${state}` : ""}${showHandle ? " handle={reorderHandle}" : ""}${iconProp}${actionProp} onSelect={selectItem} />`,
  id: "mydevstudio-v2-editor-tree-item",
  imports: ['import { EditorTreeItem } from "@mydevstudio/ui/catalog-picker";'],
};
