// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2828
// source=packages/ui/src/chat/published-sources/PublishedSources.tsx
// component=PublishedSources

import figma from "figma";

const instance = figma.selectedInstance;

export default {
  example: figma.code`<PublishedSources>
  ${instance.getSlot("Source links")}
</PublishedSources>`,
  id: "mydevstudio-v2-published-sources",
  imports: ['import { PublishedSources } from "@shared/ui/published-sources";'],
  metadata: { nestable: true },
};
