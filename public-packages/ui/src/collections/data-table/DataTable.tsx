import type { ReactNode } from "react";

import {
  type ColumnDef,
  FlexRender,
  type Row,
  type RowData,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { cn } from "../../styles/cn";
import { DataTableRow } from "./DataTableRow";

// Core row models only: the table needs no sorting, filtering or pagination.
export const dataTableFeatures = tableFeatures({});
export type DataTableFeatures = typeof dataTableFeatures;

export type DataTableProps<TData extends RowData> = {
  /** Accessible name for the table. Rendered visually hidden. */
  caption?: string;
  className?: string;
  columns: ColumnDef<DataTableFeatures, TData>[];
  data: TData[];
  /** Message shown in one spanning row when `data` is empty. */
  emptyMessage?: ReactNode;
  /** Stable row id. Needed when `selectedRowIds` is used. */
  getRowId?: (row: TData, index: number) => string;
  /** Ids of rows to show as selected. The caller owns the selection state. */
  selectedRowIds?: readonly string[];
  /** Caller-owned pagination and selection summary below the table. */
  footer?: ReactNode;
  /** Controls above the table, such as view tabs and actions. */
  toolbar?: ReactNode;
};

/** Show rows of structured data with a toolbar and an empty state. */
export function DataTable<TData extends RowData>({
  caption,
  className,
  columns,
  data,
  emptyMessage = "No results.",
  footer,
  getRowId,
  selectedRowIds,
  toolbar,
}: DataTableProps<TData>) {
  const table = useTable({ columns, data, features: dataTableFeatures, getRowId });
  const selected = new Set(selectedRowIds ?? []);
  const rows = table.getRowModel().rows;

  return (
    <div className={cn("flex min-w-0 flex-col gap-md", className)} data-slot="data-table">
      {toolbar}
      <div className="relative overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
        <table className="w-full border-collapse text-left">
          {caption ? <caption className="sr-only">{caption}</caption> : null}
          <thead>
            {table.getHeaderGroups().map((group) => (
              <DataTableRow key={group.id} state="header">
                {group.headers.map((header) => (
                  <th
                    className="px-sm text-[13px] font-medium whitespace-nowrap"
                    colSpan={header.colSpan}
                    key={header.id}
                    scope="col"
                  >
                    {header.isPlaceholder ? null : <FlexRender header={header} />}
                  </th>
                ))}
              </DataTableRow>
            ))}
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <DataTableRow>
                <td
                  className="px-sm py-md text-center text-muted-foreground"
                  colSpan={columns.length}
                >
                  {emptyMessage}
                </td>
              </DataTableRow>
            ) : (
              rows.map((row: Row<DataTableFeatures, TData>) => {
                const isSelected = selected.has(row.id);
                return (
                  <DataTableRow key={row.id} state={isSelected ? "selected" : "default"}>
                    {row.getAllCells().map((cell) => (
                      <td className="px-sm align-middle" key={cell.id}>
                        <FlexRender cell={cell} />
                      </td>
                    ))}
                  </DataTableRow>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {footer}
    </div>
  );
}
