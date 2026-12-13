// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5734
// source=packages/ui/src/collections/list/List.tsx
// component=List

import figma from "figma";

const instance = figma.selectedInstance;
const items = instance.getSlot("Items#248:13");

export default {
  example: figma.code`<List>
  ${items?.length ? items : figma.code`<ListItem>Item</ListItem>`}
</List>`,
  id: "mydevstudio-v2-list",
  imports: [
    'import { List } from "@shared/ui/list";',
    'import { ListItem } from "@shared/ui/list-item";',
  ],
};
