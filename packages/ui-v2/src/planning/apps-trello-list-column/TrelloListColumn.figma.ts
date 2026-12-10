// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=618-26616
// source=packages/ui-v2/src/planning/apps-trello-list-column/TrelloListColumn.tsx
// component=TrelloListColumn

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<TrelloListColumn title=${instance.getString("List title#618:3")} />`,
  id: "mydevstudio-v2-trello-list-column",
  imports: ['import { TrelloListColumn } from "@shared/ui-v2/trello-list-column";'],
  metadata: { nestable: true },
};
