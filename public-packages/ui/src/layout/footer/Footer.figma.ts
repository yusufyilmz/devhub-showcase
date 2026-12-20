// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=713-5815
// source=public-packages/ui/src/layout/footer/Footer.tsx
// component=Footer

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", { Desktop: "desktop", Mobile: "mobile" });
const context = instance.getEnum("Context", { Portfolio: "portfolio", Public: "public" });
const copyright =
  context === "portfolio"
    ? instance.getString("Portfolio copyright")
    : instance.getString("Copyright");

export default {
  example: figma.code`<Footer${renderProp("viewport", viewport)}${renderProp("copyright", copyright)} brand={<>{/* Brand */}</>} navigation={<>{/* Footer links */}</>} settings={<>{/* ThemeMode and language */}</>} />`,
  id: "mydevstudio-v2-footer",
  imports: ['import { Footer } from "@mydevstudio/ui/footer";'],
  metadata: { nestable: true },
};
