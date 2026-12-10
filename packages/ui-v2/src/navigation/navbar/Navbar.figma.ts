// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=952-19986
// source=packages/ui-v2/src/navigation/navbar/Navbar.tsx
// component=Navbar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("viewport", {
  desktop: "desktop",
  mobile: "mobile",
  tablet: "tablet",
});

export default {
  example: figma.code`<Navbar${renderProp("viewport", viewport)} brand={${figma.children("Portfolio wordmark")}}>{${figma.children("Menu items")}}</Navbar>`,
  id: "mydevstudio-v2-navbar",
  imports: ['import { Navbar } from "@shared/ui-v2/navbar";'],
  metadata: { nestable: true },
};
