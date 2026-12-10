// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-27629
// source=packages/ui-v2/src/editors/sortable-list/SortableList.tsx
// component=SortableList

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const empty = instance.getEnum("State", {
  Dragging: false,
  Empty: true,
  Ready: false,
  "Single item": false,
});
const single = instance.getEnum("State", {
  Dragging: false,
  Empty: false,
  Ready: false,
  "Single item": true,
});

export default {
  example: figma.code`<SortableList${renderProp("label", instance.getString("Title"))}${renderProp("status", instance.getString("Status message"))} items={${empty ? "[]" : single ? "items.slice(0, 1)" : "items"}} onChange={reorderItems} />`,
  id: "mydevstudio-v2-sortable-list",
  imports: ['import { SortableList } from "@shared/ui-v2/sortable-list";'],
};
