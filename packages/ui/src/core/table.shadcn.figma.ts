// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=21-1392
// source=packages/ui/src/core/table.tsx
// component=Table

import figma from "figma";

import { firstText, instances, join, jsxText } from "../../scripts/code-connect/shadcn/layers";

const cells = instances(figma.selectedInstance, "table item");
const header = cells.filter((cell) => cell.getPropertyValue("type") === "table head");
const body = cells.filter((cell) => cell.getPropertyValue("type") === "table item");
const columnCount = Math.max(1, header.length);
const rows: ReturnType<typeof figma.code>[] = [];
for (let index = 0; index < body.length; index += columnCount) {
  const row = body.slice(index, index + columnCount);
  const selected = row.some((cell) => cell.getPropertyValue("state") === "selected");
  const contents = join(
    row.map((cell) => figma.code`<TableCell>${jsxText(firstText(cell, ""))}</TableCell>`),
  );
  rows.push(
    figma.code`<TableRow${selected ? ' data-state="selected"' : ""}>${contents}</TableRow>`,
  );
}

export default {
  example: figma.code`
    <Table>
      <TableHeader>
        <TableRow>${join(header.map((cell) => figma.code`<TableHead scope="col">${jsxText(firstText(cell, ""))}</TableHead>`))}</TableRow>
      </TableHeader>
      <TableBody>${join(rows)}</TableBody>
    </Table>
  `,
  id: "shadcn-foundation-table",
  imports: [
    'import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@shared/ui/core/table";',
  ],
};
