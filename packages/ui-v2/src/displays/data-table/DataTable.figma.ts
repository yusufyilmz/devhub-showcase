// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18919
// source=packages/ui-v2/src/displays/data-table/DataTable.tsx
// component=DataTable

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  default: "default",
  empty: "empty",
  selected: "selected",
});

export default {
  example: figma.code`<DataTable caption="Portfolio sections" columns={sectionColumns} data={${state === "empty" ? "[]" : "sectionRows"}}${renderProp("selectedRowIds", state === "selected" ? ["cover"] : undefined)} />`,
  id: "mydevstudio-v2-data-table",
  imports: ['import { DataTable } from "@shared/ui-v2/data-table";'],
};
