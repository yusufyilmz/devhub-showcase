// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=599-46375
// source=packages/ui/src/sections/structure-and-composition/custom-content/ListRow.tsx
// component=ListRow

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  body: instance.getString("Body"),
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<ListRow {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-sections-list-row",
  imports: ['import { ListRow } from "@shared/ui/sections/structure-and-composition";'],
  metadata: { nestable: true },
};
