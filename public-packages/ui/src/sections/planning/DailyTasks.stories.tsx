import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, mocked, waitFor } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { type DailyTask, DailyTasks } from "./DailyTasks";
import { planner } from "./planning.fixtures";

const meta = {
  args: { ...planner, onSave: fn(), onToggle: fn() },
  component: DailyTasks,
  id: "pageforge-planning-daily-tasks",
  parameters: { layout: "fullscreen" },
  render: function Host(props) {
    const [items, setItems] = useState<readonly DailyTask[]>(props.items);
    return (
      <div className="mx-auto max-w-2xl">
        <DailyTasks
          {...props}
          items={items}
          onSave={
            props.onSave &&
            (async (title, id) => {
              await props.onSave?.(title, id);
              setItems((rows) =>
                id
                  ? rows.map((row) => (row.id === id ? { ...row, title } : row))
                  : [...rows, { completed: false, id: `row-${rows.length}`, title }],
              );
            })
          }
          onToggle={
            props.onToggle &&
            (async (id, completed) => {
              await props.onToggle?.(id, completed);
              setItems((rows) => rows.map((row) => (row.id === id ? { ...row, completed } : row)));
            })
          }
        />
      </div>
    );
  },
} satisfies Meta<typeof DailyTasks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const QuickAdd: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const field = canvas.getByRole("textbox", { name: "Task title" });
    await userEvent.type(field, "Order tea{Enter}");
    await expect(args.onSave).toHaveBeenCalledWith("Order tea", undefined);
    await expect(await canvas.findByRole("button", { name: "Edit Order tea" })).toBeVisible();
    await expect(field).toHaveValue("");
    const mixed = canvas.getByRole("checkbox", { name: "Complete Review interview notes" });
    await expect(mixed).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(mixed);
    await waitFor(() => expect(mixed).toBeChecked());
    await expect(args.onToggle).toHaveBeenCalledWith("notes", true);
  },
};

export const InlineEdit: Story = {
  globals: { mode: "dark", motion: "reduced", theme: "bloom" },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit Draft agenda" }));
    const input = canvas.getByRole("textbox", { name: "Task title" });
    await expect(input).toHaveFocus();
    await userEvent.clear(input);
    await userEvent.type(input, "Print handouts");
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await expect(args.onSave).toHaveBeenCalledWith("Print handouts", "agenda");
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Edit Print handouts" })).toHaveFocus(),
    );
  },
};

export const SaveFailed: Story = {
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[22rem]">
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas, userEvent }) => {
    if (!args.onSave) throw new Error("Missing task save handler");
    mocked(args.onSave).mockRejectedValueOnce(new Error("Fixture failure"));
    await userEvent.click(canvas.getByRole("button", { name: "Edit Draft agenda" }));
    const input = canvas.getByRole("textbox", { name: "Task title" });
    await userEvent.type(input, " for Monday{Enter}");
    await expect(await canvas.findByRole("alert")).toHaveTextContent(planner.labels.saveFailed);
    await expect(input).toHaveValue("Draft agenda for Monday");
    await expect(input).toHaveFocus();
    const region = canvas.getByRole("region");
    await expect(region.scrollWidth).toBeLessThanOrEqual(region.clientWidth);
  },
};

export const ReadOnly: Story = { args: { onSave: undefined, onToggle: undefined } };
export const EmptyDay: Story = { args: { items: [] } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery stories={{ default: meta, EmptyDay, QuickAdd, ReadOnly, SaveFailed }} wide />
  ),
};
