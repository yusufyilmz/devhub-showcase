// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19827
// source=packages/ui-v2/src/navigation/site-header/SiteHeader.tsx
// component=SiteHeader

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const title = instance.getString("Title#952:18");
const viewport = instance.getEnum("viewport", { desktop: "desktop", mobile: "mobile" });

export default {
  example: figma.code`<SiteHeader${renderProp("title", title)}${renderProp("viewport", viewport)} />`,
  id: "mydevstudio-v2-site-header",
  imports: ['import { SiteHeader } from "@shared/ui-v2/site-header";'],
  metadata: { nestable: true },
};
