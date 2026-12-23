import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ColumnDef } from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheck,
  GripVertical,
  Loader,
  MoreHorizontal,
  Plus,
} from "lucide-react";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { Media } from "../../displays/media/Media";
import { Tag } from "../../feedback/tag";
import { Checkbox } from "../../forms/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../navigation/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../overlays/dropdown-menu";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { FolderStack } from "../folder-stack/FolderStack";
import { reviewFolders } from "../folder-stack/FolderStack.fixtures";
import { ReviewTimeline } from "../timeline/Timeline.fixtures";
import type { DataTableFeatures, DataTableProps } from "./DataTable";
import { DataTable } from "./DataTable";
import type { DataTableRowProps } from "./DataTableRow";
import { DataTableRow } from "./DataTableRow";

type Section = {
  id: string;
  limit: number;
  reviewer: string;
  status: "Done" | "In Process";
  target: number;
  title: string;
  type: string;
};

type SectionColumn = ColumnDef<DataTableFeatures, Section>;

const basicColumns: SectionColumn[] = [
  { accessorKey: "title", header: "Header" },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "reviewer", header: "Reviewer" },
];

const rows: Section[] = [
  {
    id: "cover",
    limit: 5,
    reviewer: "Eddie Lake",
    status: "In Process",
    target: 18,
    title: "Cover page",
    type: "Cover page",
  },
  {
    id: "toc",
    limit: 24,
    reviewer: "Eddie Lake",
    status: "Done",
    target: 29,
    title: "Table of contents",
    type: "Table of contents",
  },
  {
    id: "summary",
    limit: 10,
    reviewer: "Eddie Lake",
    status: "Done",
    target: 13,
    title: "Executive summary",
    type: "Narrative",
  },
  {
    id: "technical",
    limit: 23,
    reviewer: "Jamik Tashpulatov",
    status: "In Process",
    target: 27,
    title: "Technical approach",
    type: "Narrative",
  },
];

const views = ["Outline", "Past Performance", "Key Personnel", "Focus Documents"].map((name) => ({
  name,
  // Radix derives IDs from values. Spaces would split the aria-controls reference.
  value: name.replaceAll(" ", "-"),
}));

const fields = [
  { id: "type", label: "Section Type" },
  { id: "status", label: "Status" },
  { id: "target", label: "Target" },
  { id: "limit", label: "Limit" },
  { id: "reviewer", label: "Reviewer" },
] as const;

function ReviewTable({ data, selectedRowIds = [], ...props }: DataTableProps<Section>) {
  const [sections, setSections] = useState(data);
  const [selected, setSelected] = useState(selectedRowIds);
  const [hidden, setHidden] = useState<string[]>([]);
  const [view, setView] = useState("Outline");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [dragged, setDragged] = useState<string>();
  const entries = view === "Outline" ? sections : [];
  const pageCount = Math.max(1, Math.ceil(entries.length / pageSize));
  const visible = entries.slice(page * pageSize, (page + 1) * pageSize);
  const selectedCount = visible.filter(({ id }) => selected.includes(id)).length;

  function select(ids: string[], checked: boolean) {
    setSelected((previous) =>
      checked ? [...new Set([...previous, ...ids])] : previous.filter((id) => !ids.includes(id)),
    );
  }

  function move(sourceId: string, targetId: string) {
    if (sourceId === targetId) return;
    setSections((previous) => {
      const source = previous.findIndex(({ id }) => id === sourceId);
      const target = previous.findIndex(({ id }) => id === targetId);
      if (source < 0 || target < 0) return previous;
      const next = [...previous];
      const [moved] = next.splice(source, 1);
      if (moved) next.splice(target, 0, moved);
      return next;
    });
  }

  const columns: SectionColumn[] = [
    {
      cell: ({ row: { original } }) => (
        <span
          aria-hidden="true"
          className="inline-flex cursor-grab active:cursor-grabbing"
          draggable
          onDragEnd={() => setDragged(undefined)}
          onDragOver={(event) => {
            if (dragged) event.preventDefault();
          }}
          onDragStart={(event) => {
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", original.id);
            setDragged(original.id);
          }}
          onDrop={(event) => {
            event.preventDefault();
            if (dragged) move(dragged, original.id);
            setDragged(undefined);
          }}
        >
          <GripVertical className="size-4" />
        </span>
      ),
      header: () => <span className="sr-only">Reorder</span>,
      id: "reorder",
    },
    {
      cell: ({ row: { original } }) => (
        <Checkbox
          aria-label={`Select ${original.title}`}
          checked={selected.includes(original.id)}
          onCheckedChange={(checked) => select([original.id], checked === true)}
        />
      ),
      header: () => (
        <Checkbox
          aria-label="Select all visible rows"
          checked={selectedCount > 0 && (selectedCount === visible.length || "indeterminate")}
          disabled={!visible.length}
          onCheckedChange={(checked) =>
            select(
              visible.map(({ id }) => id),
              checked === true,
            )
          }
        />
      ),
      id: "select",
    },
    { accessorKey: "title", header: "Header" },
    {
      accessorKey: "type",
      cell: ({ row }) => <Tag label={row.original.type} />,
      header: "Section Type",
    },
    {
      accessorKey: "status",
      cell: ({ row }) => {
        const { status } = row.original;
        const Icon = status === "Done" ? CircleCheck : Loader;
        return (
          <span className="inline-flex items-center gap-xs whitespace-nowrap">
            <Icon
              aria-hidden="true"
              className={status === "Done" ? "size-4 text-success" : "size-4 text-muted-foreground"}
            />
            <Tag label={status} />
          </span>
        );
      },
      header: "Status",
    },
    { accessorKey: "target", header: "Target" },
    { accessorKey: "limit", header: "Limit" },
    { accessorKey: "reviewer", header: "Reviewer" },
    {
      cell: ({ row: { original } }) => {
        const index = sections.indexOf(original);
        const before = sections[index - 1];
        const after = sections[index + 1];
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                aria-label={`Actions for ${original.title}`}
                presentation="icon"
                size="sm"
                variant="ghost"
              >
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                disabled={!before}
                onSelect={() => before && move(original.id, before.id)}
              >
                Move up
              </DropdownMenuItem>
              <DropdownMenuItem
                disabled={!after}
                onSelect={() => after && move(original.id, after.id)}
              >
                Move down
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
      header: () => <span className="sr-only">Actions</span>,
      id: "actions",
    },
  ];

  const table = (
    <DataTable
      {...props}
      columns={columns.filter(
        (column) => !("accessorKey" in column) || !hidden.includes(String(column.accessorKey)),
      )}
      data={visible}
      footer={
        <div className="flex flex-wrap items-center justify-between gap-sm text-sm">
          <p aria-live="polite" className="text-muted-foreground">
            {selectedCount} of {visible.length} row(s) selected.
          </p>
          <div className="flex flex-wrap items-center gap-sm">
            <label className="flex items-center gap-xs">
              Rows per page
              <select
                className="rounded-md border border-border bg-background px-2 py-1"
                onChange={(event) => {
                  setPageSize(Number(event.target.value));
                  setPage(0);
                }}
                value={pageSize}
              >
                <option value={2}>2</option>
                <option value={10}>10</option>
              </select>
            </label>
            <span>
              Page {page + 1} of {pageCount}
            </span>
            <div className="flex gap-xs">
              <Button
                aria-label="First page"
                disabled={page === 0}
                onClick={() => setPage(0)}
                presentation="icon"
                size="sm"
                variant="outline"
              >
                <ChevronsLeft />
              </Button>
              <Button
                aria-label="Previous page"
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
                presentation="icon"
                size="sm"
                variant="outline"
              >
                <ChevronLeft />
              </Button>
              <Button
                aria-label="Next page"
                disabled={page === pageCount - 1}
                onClick={() => setPage(page + 1)}
                presentation="icon"
                size="sm"
                variant="outline"
              >
                <ChevronRight />
              </Button>
              <Button
                aria-label="Last page"
                disabled={page === pageCount - 1}
                onClick={() => setPage(pageCount - 1)}
                presentation="icon"
                size="sm"
                variant="outline"
              >
                <ChevronsRight />
              </Button>
            </div>
          </div>
        </div>
      }
      selectedRowIds={selected}
    />
  );
  return (
    <Tabs
      className="gap-md"
      onValueChange={(next) => {
        setView(next);
        setPage(0);
      }}
      value={view}
    >
      <div className="flex flex-wrap items-center justify-between gap-sm">
        <TabsList aria-label="Section views">
          {views.map(({ name, value }) => (
            <TabsTrigger key={value} value={value}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex flex-wrap gap-xs">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Customize Columns</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {fields.map(({ id, label }) => (
                <DropdownMenuItem
                  aria-checked={!hidden.includes(id)}
                  key={id}
                  onSelect={(event) => {
                    event.preventDefault();
                    setHidden((previous) =>
                      previous.includes(id)
                        ? previous.filter((key) => key !== id)
                        : [...previous, id],
                    );
                  }}
                  role="menuitemcheckbox"
                >
                  <span aria-hidden="true" className="w-4">
                    {hidden.includes(id) ? "" : "✓"}
                  </span>
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            onClick={() => {
              setView("Outline");
              setSections([
                ...sections,
                {
                  id: `section-${sections.length}`,
                  limit: 0,
                  reviewer: "Unassigned",
                  status: "In Process",
                  target: 0,
                  title: "New section",
                  type: "Narrative",
                },
              ]);
              setPage(Math.floor(sections.length / pageSize));
            }}
            variant="outline"
          >
            <Plus /> Add Section
          </Button>
        </div>
      </div>
      {views.map(({ value }) => (
        <TabsContent key={value} value={value}>
          {value === view && table}
        </TabsContent>
      ))}
    </Tabs>
  );
}

const dataTableStory = {
  args: {
    caption: "Portfolio sections",
    columns: basicColumns,
    data: rows,
    getRowId: (row: Section) => row.id,
  },
  render: (args) => <ReviewTable {...args} />,
} satisfies Meta<typeof DataTable<Section>>;

const meta = {
  component: DataTable<Section>,
  parameters: { layout: "padded" },
  subcomponents: { DataTableRow },
  tags: ["autodocs"],
  title: "UI/Collections/Data Table",
} satisfies Meta<typeof DataTable<Section>>;

export default meta;

type DataTableStory = StoryObj<typeof dataTableStory & { component: typeof DataTable<Section> }>;

export const Default: DataTableStory = {
  ...dataTableStory,
  play: async ({ canvas }) => {
    const table = canvas.getByRole("table");
    const views = canvas.getByRole("tablist").parentElement;
    await expect(table.parentElement).toHaveStyle({ overflowX: "auto", position: "relative" });
    await expect(views?.scrollWidth).toBeLessThanOrEqual(views?.clientWidth ?? 0);
  },
};

export const Selected: DataTableStory = {
  ...dataTableStory,
  args: { ...dataTableStory.args, selectedRowIds: ["cover"] },
};

export const Empty: DataTableStory = {
  ...dataTableStory,
  args: { ...dataTableStory.args, data: [] },
};

export const WithToolbar: DataTableStory = {
  ...dataTableStory,
  args: {
    ...dataTableStory.args,
    toolbar: <p className="text-sm text-muted-foreground">{rows.length} sections</p>,
  },
  render: (args) => <DataTable<Section> {...args} />,
};

export const Interaction: DataTableStory = {
  ...dataTableStory,
  play: async ({ canvas, userEvent }) => {
    const outline = canvas.getByRole("tab", { name: "Outline" });
    const panel = canvas.getByRole("tabpanel", { name: "Outline" });
    await expect(outline).toHaveAttribute("aria-controls", panel.id);
    await expect(panel).toContainElement(canvas.getByRole("table"));
    await userEvent.click(outline);
    await userEvent.keyboard("{ArrowRight}");
    await expect(await canvas.findByRole("tabpanel", { name: "Past Performance" })).toBeVisible();
    await userEvent.keyboard("{Home}");
    await canvas.findByRole("tabpanel", { name: "Outline" });
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Cover page" }));
    await expect(canvas.getByRole("checkbox", { name: "Select all visible rows" })).toHaveAttribute(
      "aria-checked",
      "mixed",
    );
    await expect(canvas.getByText("1 of 4 row(s) selected.")).toBeVisible();
    await userEvent.selectOptions(canvas.getByRole("combobox", { name: "Rows per page" }), "2");
    await userEvent.click(canvas.getByRole("button", { name: "Next page" }));
    await expect(canvas.getByText("Page 2 of 2")).toBeVisible();
    await expect(canvas.getByRole("cell", { name: "Executive summary" })).toBeVisible();
  },
};

export const DarkReview: DataTableStory = {
  ...dataTableStory,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Cover page" }));
    await expect(canvas.getByText("1 of 4 row(s) selected.")).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Load YouTube video: Video preview" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Cover page" }));
  },
  render: (args) => (
    <div className="grid max-w-[1600px] gap-lg xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="grid min-w-0 content-start gap-lg">
        <ReviewTable {...args} />
        <div className="grid items-start gap-sm sm:grid-cols-2">
          <Media title="Video preview" youtubeId="dQw4w9WgXcQ" />
          <Media sourceUrl="https://www.instagram.com/p/ABC123/" title="View on Instagram" />
          <Media title="Media unavailable" />
        </div>
      </div>
      <div className="grid min-w-0 content-start gap-lg">
        <FolderStack entries={reviewFolders} label="Project folders" resetLabel="Reset order" />
        <ReviewTimeline />
      </div>
    </div>
  ),
};

export const AllVariants: DataTableStory = {
  ...dataTableStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <DataTable key="default" {...dataTableStory.args} />],
        [
          "Selected row",
          <DataTable
            key="selected-row"
            {...dataTableStory.args}
            caption="Selected portfolio sections"
            selectedRowIds={["cover"]}
          />,
        ],
        [
          "Empty",
          <DataTable
            key="empty"
            {...dataTableStory.args}
            caption="Empty portfolio sections"
            data={[]}
          />,
        ],
        [
          "With toolbar",
          <DataTable
            key="with-toolbar"
            {...dataTableStory.args}
            caption="Portfolio sections with toolbar"
            toolbar={<p className="text-sm text-muted-foreground">{rows.length} sections</p>}
          />,
        ],
      ]}
      wide
    />
  ),
};

function TableRowExample({ state, ...props }: DataTableRowProps) {
  return (
    <table className="w-full border-collapse">
      {state === "header" ? (
        <thead>
          <DataTableRow {...props} state="header">
            <th className="px-sm" scope="col">
              Section
            </th>
            <th className="px-sm" scope="col">
              Status
            </th>
            <th className="px-sm" scope="col">
              Owner
            </th>
          </DataTableRow>
        </thead>
      ) : (
        <tbody>
          <DataTableRow {...props} state={state}>
            <td className="px-sm">Cover page</td>
            <td className="px-sm">In process</td>
            <td className="px-sm">Eddie Lake</td>
          </DataTableRow>
        </tbody>
      )}
    </table>
  );
}

const dataTableRowStory = {
  args: { state: "default" },
  argTypes: {
    state: { control: "select", options: ["default", "selected", "dragging", "header"] },
  },
  render: (args) => <TableRowExample {...args} />,
} satisfies Meta<typeof DataTableRow>;

type DataTableRowStory = StoryObj<typeof dataTableRowStory & { component: typeof DataTableRow }>;

export const DataTableRowDefault: DataTableRowStory = {
  ...dataTableRowStory,
};

export const DataTableRowSelected: DataTableRowStory = {
  ...dataTableRowStory,
  args: { ...dataTableRowStory.args, state: "selected" },
};

export const DataTableRowDragging: DataTableRowStory = {
  ...dataTableRowStory,
  args: { ...dataTableRowStory.args, state: "dragging" },
};

export const DataTableRowHeader: DataTableRowStory = {
  ...dataTableRowStory,
  args: { ...dataTableRowStory.args, state: "header" },
};

export const DataTableRowAllVariants: DataTableRowStory = {
  ...dataTableRowStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Default", <TableRowExample key="default" state="default" />],
        ["Selected", <TableRowExample key="selected" state="selected" />],
        ["Dragging", <TableRowExample key="dragging" state="dragging" />],
        ["Header", <TableRowExample key="header" state="header" />],
      ]}
    />
  ),
};
