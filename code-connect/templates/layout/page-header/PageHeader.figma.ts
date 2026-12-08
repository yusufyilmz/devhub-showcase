// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=729-8114
// source=packages/ui/src/layout/page-header/PageHeader.tsx
// component=PageHeader

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.getEnum("Heading", { Off: "off", On: "on" });

export default {
  example: figma.code`${heading === "on" ? figma.code`<PageHeader variant="composition" heading={{ title: "Projects" }} actions={actions} />` : figma.code`<PageHeader variant="composition" actions={actions} />`}`,
  id: "mydevstudio-page-header",
  imports: ['import { PageHeader } from "@shared/ui/navigation";'],
};
