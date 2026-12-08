// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1346-2828
// source=packages/ui/src/portfolio/assistant-tools.tsx
// component=PublishedSources

import figma from "figma";

export default {
  example: figma.code`<PublishedSources sources={[
  { href: "/your-site#projects", label: "Projects" },
  { href: "/your-site#skills", label: "Skills" },
]} />`,
  id: "mydevstudio-published-sources",
  imports: ['import { PublishedSources } from "@shared/ui/portfolio";'],
};
