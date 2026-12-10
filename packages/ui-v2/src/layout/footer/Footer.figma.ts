// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=713-5815
// source=packages/ui-v2/src/layout/footer/Footer.tsx
// component=Footer

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", { Desktop: "desktop", Mobile: "mobile" });
const context = instance.getEnum("Context", { Portfolio: "portfolio", Public: "public" });
const copyright =
  context === "portfolio"
    ? instance.getString("Portfolio copyright#716:0")
    : instance.getString("Copyright#713:38");

export default {
  example: figma.code`<Footer${renderProp("viewport", viewport)}${renderProp("copyright", copyright)} brand={<>{/* Brand */}</>} navigation={<>{/* Footer links */}</>} settings={<>{/* ThemeMode and language */}</>} />`,
  id: "mydevstudio-v2-footer",
  imports: ['import { Footer } from "@shared/ui-v2/footer";'],
  metadata: { nestable: true },
};
