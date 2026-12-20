// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=713-5616
// source=public-packages/ui/src/layout/header/Header.tsx
// component=Header

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const context = instance.getEnum("Context", {
  Portfolio: "portfolio",
  Public: "public",
  Studio: "studio",
});
const viewport = instance.getEnum("Viewport", {
  Compact: "compact",
  Desktop: "desktop",
  Mobile: "mobile",
});

export default {
  example: figma.code`<Header${renderProp("context", context)}${renderProp("viewport", viewport)} leading={<>{/* Brand */}</>} navigation={<>{/* NavigationMenu */}</>} actions={<>{/* Sign in, or Studio search, messages, notifications and account */}</>} settings={<>{/* Language and appearance */}</>} />`,
  id: "mydevstudio-v2-header",
  imports: ['import { Header } from "@mydevstudio/ui/header";'],
  metadata: { nestable: true },
};
