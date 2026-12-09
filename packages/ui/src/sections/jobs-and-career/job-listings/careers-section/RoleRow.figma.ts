// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=340-12782
// source=packages/ui/src/sections/jobs-and-career/job-listings/careers-section/RoleRow.tsx
// component=RoleRow

import figma from "figma";

const node = figma.selectedInstance;
const props = {
  body: node.getString("Body"),
  meta: node.getString("Meta"),
  open: node.getEnum("Open", { false: false, true: true }),
  title: node.getString("Title"),
};

export default {
  example: figma.code`<RoleRow {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-340-12782",
  imports: ['import { RoleRow } from "@shared/ui/sections/jobs-and-career";'],
  metadata: { nestable: true },
};
