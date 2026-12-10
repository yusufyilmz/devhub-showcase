// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=618-26591
// source=packages/ui-v2/src/planning/apps-trello-card/TrelloCard.tsx
// component=TrelloCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const showDescription = instance.getBoolean("Show description#618:2");

export default {
  example: figma.code`<TrelloCard${renderProp("showDescription", showDescription)} title=${instance.getString("Title#618:0")} description=${instance.getString("Description#618:1")} />`,
  id: "mydevstudio-v2-trello-card",
  imports: ['import { TrelloCard } from "@shared/ui-v2/trello-card";'],
  metadata: { nestable: true },
};
