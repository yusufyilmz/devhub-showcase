// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5731
// source=packages/ui/src/collections/list-item/ListItem.tsx
// component=ListItem

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label#248:12");

export default {
  example: figma.code`<ListItem>{${JSON.stringify(label)}}</ListItem>`,
  id: "mydevstudio-v2-list-item",
  imports: ['import { ListItem } from "@shared/ui/list-item";'],
};
