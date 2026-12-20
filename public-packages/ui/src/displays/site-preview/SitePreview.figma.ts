// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1411-2239
// source=public-packages/ui/src/displays/site-preview/SitePreview.tsx
// component=SitePreview

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const view = instance.getEnum("View", { CV: "cv", Portfolio: "portfolio" });
const viewport = instance.getEnum("Viewport", { Compact: "compact", Wide: "wide" });
const portfolioName = instance.getString("Portfolio name");
const cvName = instance.getString("CV name");

export default {
  example: figma.code`<SitePreview address={siteAddress}${renderProp("defaultView", view)}${renderProp("viewport", viewport)} portfolio={<PortfolioSample${renderProp("name", portfolioName)} />} cv={<CvSample${renderProp("name", cvName)} />} />`,
  id: "mydevstudio-v2-site-preview",
  imports: ['import { SitePreview } from "@mydevstudio/ui/site-preview";'],
};
