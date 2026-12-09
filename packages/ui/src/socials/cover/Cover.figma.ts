// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=714-6418
// source=packages/ui/src/socials/cover/Cover.tsx
// component=Cover

import figma from "figma";

const instance = figma.selectedInstance;
const viewport = instance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
  Tablet: "tablet",
});
const role = instance.getEnum("Role", { Owner: "owner", Visitor: "visitor" });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("viewport", viewport)}${renderProp("role", role)}`;

export default {
  example: figma.code`<Cover${props} name="Alex Rivera" />`,
  id: "mydevstudio-cover",
  imports: ['import { Cover } from "@shared/ui/socials";'],
};
