// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=248-5731
// source=public-packages/ui/src/collections/list/ListItem.tsx
// component=ListItem

import figma from "figma";

import { listItemTemplate } from "./ListItem.figma.helpers";

export default { id: listItemTemplate.id, ...listItemTemplate.render(figma.selectedInstance) };
