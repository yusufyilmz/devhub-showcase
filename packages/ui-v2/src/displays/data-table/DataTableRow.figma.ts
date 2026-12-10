// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=950-18797
// source=packages/ui-v2/src/displays/data-table/DataTableRow.tsx
// component=DataTableRow

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  default: "default",
  dragging: "dragging",
  header: "header",
  selected: "selected",
});

export default {
  example: figma.code`<table><tbody><DataTableRow state=${JSON.stringify(state)}><td>${instance.getString("Header#950:31")}</td></DataTableRow></tbody></table>`,
  id: "mydevstudio-v2-data-table-row",
  imports: ['import { DataTableRow } from "@shared/ui-v2/data-table";'],
};
