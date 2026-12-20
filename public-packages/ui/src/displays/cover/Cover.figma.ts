// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=714-6418
// source=public-packages/ui/src/displays/cover/Cover.tsx
// component=Cover

import figma from "figma";

const instance = figma.selectedInstance;
const name = instance.getString("Name");
const viewport = instance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
  Tablet: "tablet",
});
const viewer = instance.getEnum("Role", { Owner: "owner", Visitor: "visitor" });

export default {
  example: figma.code`<Cover name={${JSON.stringify(name)}} viewport=${JSON.stringify(viewport)} viewer=${JSON.stringify(viewer)}${viewer === "owner" ? figma.code` onChangeCover={handleChangeCover}` : figma.code` actions={profileActions}`} />`,
  id: "mydevstudio-v2-cover",
  imports: ['import { Cover } from "@mydevstudio/ui/cover";'],
};
