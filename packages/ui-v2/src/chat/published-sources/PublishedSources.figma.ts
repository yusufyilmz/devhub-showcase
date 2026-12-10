// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2828
// source=packages/ui-v2/src/chat/published-sources/PublishedSources.tsx
// component=PublishedSources

import figma from "figma";

export default {
  example: figma.code`<PublishedSources>
  {${figma.children("Source links#1346:212")}}
</PublishedSources>`,
  id: "mydevstudio-v2-published-sources",
  imports: ['import { PublishedSources } from "@shared/ui-v2/published-sources";'],
  metadata: { nestable: true },
};
