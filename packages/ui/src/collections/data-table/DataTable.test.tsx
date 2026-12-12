// @vitest-environment jsdom

import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import type { ColumnDef } from "@tanstack/react-table";

import { DataTable, type DataTableFeatures } from "./DataTable";
import { DataTableRow } from "./DataTableRow";

type Section = { id: string; title: string; status: string };

const columns: ColumnDef<DataTableFeatures, Section>[] = [
  { accessorKey: "title", header: "Section" },
  { accessorKey: "status", header: "Status" },
];

const data: Section[] = [
  { id: "cover", status: "Done", title: "Cover page" },
  { id: "toc", status: "In process", title: "Table of contents" },
];

describe("DataTable", () => {
  afterEach(cleanup);

  it("renders headers and one row per item", () => {
    render(<DataTable caption="Sections" columns={columns} data={data} getRowId={(r) => r.id} />);

    const table = screen.getByRole("table", { name: "Sections" });
    expect(
      within(table)
        .getAllByRole("columnheader")
        .map((h) => h.textContent),
    ).toEqual(["Section", "Status"]);
    expect(within(table).getAllByRole("row")).toHaveLength(3);
    expect(screen.getByText("Table of contents")).toBeTruthy();
  });

  it("marks selected rows by id", () => {
    render(
      <DataTable columns={columns} data={data} getRowId={(r) => r.id} selectedRowIds={["toc"]} />,
    );

    const selected = screen.getByText("Table of contents").closest("tr");
    expect(selected?.getAttribute("aria-selected")).toBe("true");
    expect(selected?.getAttribute("data-state")).toBe("selected");
    expect(screen.getByText("Cover page").closest("tr")?.getAttribute("aria-selected")).toBeNull();
  });

  it("shows the empty message in one spanning row", () => {
    render(<DataTable columns={columns} data={[]} emptyMessage="Nothing yet." />);

    const cell = screen.getByText("Nothing yet.");
    expect(cell.getAttribute("colspan")).toBe("2");
  });

  it("renders the toolbar above the table", () => {
    render(<DataTable columns={columns} data={data} toolbar={<div>View tabs</div>} />);

    expect(screen.getByText("View tabs")).toBeTruthy();
  });
});

describe("DataTableRow", () => {
  afterEach(cleanup);

  it("exposes its state as a data attribute", () => {
    render(
      <table>
        <tbody>
          <DataTableRow state="dragging">
            <td>Drag me</td>
          </DataTableRow>
        </tbody>
      </table>,
    );

    expect(screen.getByText("Drag me").closest("tr")?.getAttribute("data-state")).toBe("dragging");
  });
});
