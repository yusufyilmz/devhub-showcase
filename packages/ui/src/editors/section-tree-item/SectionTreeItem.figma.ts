// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=863-16828
// source=packages/ui/src/editors/section-tree-item/SectionTreeItem.tsx
// component=SectionTreeItem

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  default: "default",
  dragging: "dragging",
  focused: "focused",
  hidden: "hidden",
  locked: "locked",
  selected: "selected",
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}`;

export default {
  example: figma.code`<SectionTreeItem${props} title="Hero" detail="Homepage · Cover section" />`,
  id: "mydevstudio-section-tree-item",
  imports: ['import { SectionTreeItem } from "@shared/ui/editors";'],
};
