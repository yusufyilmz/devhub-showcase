// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5734
// source=packages/ui-v2/src/displays/list/List.tsx
// component=List

import figma from "figma";

const instance = figma.selectedInstance;
const items = instance.getInstanceSwap("Items#248:13");

export default {
  example: figma.code`<List>
  ${items.executeTemplate().example}
</List>`,
  id: "mydevstudio-v2-list",
  imports: [
    'import { List } from "@shared/ui-v2/list";',
    'import { ListItem } from "@shared/ui-v2/list-item";',
  ],
};
