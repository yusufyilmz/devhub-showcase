// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=713-5616
// source=packages/ui/src/navigation/header/Header.tsx
// component=Header

import figma from "figma";

const instance = figma.selectedInstance;
const variant = instance.getEnum("Context", {
  Portfolio: "user",
  Public: "platform",
  Studio: "platform",
});
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Header${renderProp("variant", variant)} links={links} cta={cta} actions={actions} />`,
  id: "mydevstudio-header",
  imports: ['import { Header } from "@shared/ui/navigation";'],
};
