// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-19426
// source=packages/ui-v2/src/displays/item-collections/ItemCollections.tsx
// component=ItemCollections

import figma from "figma";

const instance = figma.selectedInstance;
const renderer = instance.getEnum("renderer", {
  accordion: "accordion",
  cards: "cards",
  carousel: "carousel",
  gallery: "gallery",
  masonry: "masonry",
  steps: "steps",
  tabs: "tabs",
  text: "text",
  timeline: "timeline",
});

export default {
  example: figma.code`<ItemCollections label="Selected work" renderer=${JSON.stringify(renderer)} items={[{ id: "case-study", title: "Case study", content: <ItemContent body="A concise description of the work." /> }]} />`,
  id: "mydevstudio-v2-item-collections",
  imports: [
    'import { ItemCollections } from "@shared/ui-v2/item-collections";',
    'import { ItemContent } from "@shared/ui-v2/item-content";',
  ],
};
