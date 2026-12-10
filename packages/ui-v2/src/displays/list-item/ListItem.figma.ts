// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5731
// source=packages/ui-v2/src/displays/list-item/ListItem.tsx
// component=ListItem

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label#248:12");

export default {
  example: figma.code`<List>
  <ListItem>{${JSON.stringify(label)}}</ListItem>
</List>`,
  id: "mydevstudio-v2-list-item",
  imports: [
    'import { List } from "@shared/ui-v2/list";',
    'import { ListItem } from "@shared/ui-v2/list-item";',
  ],
};
