import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ColumnDef } from "@tanstack/react-table";

import { DataTable, type DataTableFeatures } from "./DataTable";

type Section = { id: string; reviewer: string; status: string; title: string };

const columns: ColumnDef<DataTableFeatures, Section>[] = [
  { accessorKey: "title", header: "Header" },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "reviewer", header: "Reviewer" },
];

const rows: Section[] = [
  { id: "cover", reviewer: "Eddie Lake", status: "Done", title: "Cover page" },
  { id: "toc", reviewer: "Jamik Tashpulatov", status: "In process", title: "Table of contents" },
  { id: "projects", reviewer: "Assign reviewer", status: "Not started", title: "Projects" },
];

const meta = {
  args: {
    caption: "Portfolio sections",
    columns,
    data: rows,
    getRowId: (row: Section) => row.id,
  },
  component: DataTable,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Displays/DataTable",
} satisfies Meta<typeof DataTable<Section>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { selectedRowIds: ["toc"] },
};

export const Empty: Story = {
  args: { data: [], emptyMessage: "No sections yet." },
};

export const WithToolbar: Story = {
  args: { toolbar: <p className="text-sm text-muted-foreground">{`${rows.length} sections`}</p> },
};
