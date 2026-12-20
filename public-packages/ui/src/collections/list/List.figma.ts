// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5734
// source=public-packages/ui/src/collections/list/List.tsx
// component=List

import figma from "figma";

import { withTemplate } from "../../utils/nested-example.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";
import { listItemTemplate } from "./ListItem.figma.helpers";

const instance = figma.selectedInstance;
const items = renderLayers(slotLayers(instance, "Items"), withTemplate(listItemTemplate));

export default {
  example: figma.code`<List>
  ${items?.length ? items : figma.code`<ListItem>Item</ListItem>`}
</List>`,
  id: "mydevstudio-v2-list",
  imports: [
    'import { List } from "@mydevstudio/ui/list";',
    'import { ListItem } from "@mydevstudio/ui/list-item";',
  ],
};
