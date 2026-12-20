// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18919
// source=public-packages/ui/src/collections/data-table/DataTable.tsx
// component=DataTable

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  default: "default",
  empty: "empty",
  selected: "selected",
});

export default {
  example: figma.code`<DataTable caption="Portfolio sections" columns={sectionColumns} data={${state === "empty" ? "[]" : "sectionRows"}}${state === "selected" ? ' getRowId={(row) => row.id} selectedRowIds={["cover"]}' : ""} />`,
  id: "mydevstudio-v2-data-table",
  imports: ['import { DataTable } from "@mydevstudio/ui/data-table";'],
};
