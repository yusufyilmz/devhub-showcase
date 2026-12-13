import { useRef, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, waitFor, within } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { DailyTasksSection, type DailyTasksSectionProps } from "./DailyTasksSection";

function DailyTasksPreview({
  failFirstSave,
  ...props
}: DailyTasksSectionProps & { failFirstSave?: boolean }) {
  const [items, setItems] = useState(props.items);
  const [paused, setPaused] = useState(props.focusSession?.paused ?? false);
  const shouldFail = useRef(failFirstSave);
  const focus = props.focusSession;
  return (
    <DailyTasksSection
      {...props}
      focusSession={
        focus
          ? {
              ...focus,
              pauseAction: focus.pauseAction && {
                ...focus.pauseAction,
                onChange: (value) => {
                  focus.pauseAction?.onChange(value);
                  setPaused(value);
                },
              },
              paused,
            }
          : undefined
      }
      items={items}
      onSave={async (title, id) => {
        await props.onSave(title, id);
        if (shouldFail.current) {
          shouldFail.current = false;
          throw new Error("Save failed");
        }
        setItems((current) =>
          id
            ? current.map((item) => (item.id === id ? { ...item, title } : item))
            : [...current, { completed: false, id: crypto.randomUUID(), title }],
        );
      }}
      onToggle={(id, completed) => {
        props.onToggle(id, completed);
        setItems((current) =>
          current.map((item) => (item.id === id ? { ...item, completed } : item)),
        );
      }}
    />
  );
}

const meta = {
  args: {
    eyebrow: "Private · owner only",
    items: [
      {
        completed: false,
        id: "greens",
        source: "Kitchen",
        status: "High",
        time: "09:00",
        title: "Order seasonal greens",
      },
      {
        completed: false,
        id: "booking",
        source: "Front of house",
        time: "11:30",
        title: "Confirm Saturday booking",
      },
      {
        completed: false,
        id: "menu",
        source: "Site",
        time: "15:00",
        title: "Update the menu draft",
      },
      {
        completed: true,
        id: "shutters",
        source: "Done",
        status: "Done",
        time: "08:00",
        title: "Open the shutters",
      },
    ],
    labels: {
      add: "Add task",
      cancel: "Cancel",
      complete: (title: string) => `Complete ${title}`,
      edit: (title: string) => `Edit ${title}`,
      editHeading: "Edit task",
      quickAddPlaceholder: "Call the grower",
      save: "Save task",
      saveFailed: "Could not save this task. Try again.",
      summary: (remaining: number, completed: number) =>
        `${remaining} remaining · ${completed} completed`,
      titleField: "Task title",
    },
    onSave: fn(),
    onToggle: fn(),
    openWeek: { label: "Open week", onOpen: fn() },
    title: "Today’s tasks",
  },
  component: DailyTasksSection,
  decorators: [
    (Story) => (
      <div style={{ paddingInline: "clamp(20px, 5.55vw, 80px)" }}>
        <PortfolioStoryFrame fullBleed>
          <Story />
        </PortfolioStoryFrame>
      </div>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-daily-tasks",
  parameters: { layout: "fullscreen", pageCanvas: true },
  render: (args) => <DailyTasksPreview {...args} />,
  tags: ["autodocs"],
} satisfies Meta<typeof DailyTasksSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DailyList: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Task title" });
    const list = canvas.getByRole("list");
    const add = canvas.getByRole("button", { name: "Add task" });
    await expect(input.compareDocumentPosition(list)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    await expect(list.compareDocumentPosition(add)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    await userEvent.type(input, "Send the lunch menu");
    await userEvent.click(add);
    await expect(args.onSave).toHaveBeenCalledWith("Send the lunch menu", undefined);
    await expect(canvas.getByText("Send the lunch menu")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Open week" }));
    await expect(args.openWeek?.onOpen).toHaveBeenCalledOnce();
  },
};

export const InlineEdit: Story = {
  args: { initialEditedTaskId: "menu" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("form", { name: "Edit Update the menu draft" })).toBeVisible();
    await expect(canvas.getByText("Confirm Saturday booking")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await expect(
      canvas.queryByRole("form", { name: "Edit Update the menu draft" }),
    ).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Edit Update the menu draft" })).toHaveFocus();
  },
};

export const SaveFailed: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit Update the menu draft" }));
    const form = canvas.getByRole("form", { name: "Edit Update the menu draft" });
    const field = within(form).getByRole("textbox", { name: "Task title" });
    await userEvent.clear(field);
    await userEvent.type(field, "Send the menu draft");
    await userEvent.click(canvas.getByRole("button", { name: "Save task" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Could not save this task");
    await expect(field).toHaveValue("Send the menu draft");
    await userEvent.click(canvas.getByRole("button", { name: "Save task" }));
    const editButton = await canvas.findByRole("button", { name: "Edit Send the menu draft" });
    await waitFor(() => expect(editButton).toHaveFocus());
  },
  render: (args) => <DailyTasksPreview {...args} failFirstSave />,
};

export const TaskGrid: Story = {
  args: { layout: "task-grid" },
  play: async ({ args, canvas, userEvent }) => {
    const section = canvas.getByRole("region", { name: "Today’s tasks" });
    const [first, second] = canvas.getAllByRole("listitem");
    if (!first || !second) throw new Error("The task grid needs two entries.");
    await expect(within(first).getByText("Kitchen")).toBeVisible();
    await expect(within(first).getByText("High")).toBeVisible();
    const checkbox = within(first).getByRole("checkbox", {
      name: "Complete Order seasonal greens",
    });
    await userEvent.click(checkbox);
    await expect(args.onToggle).toHaveBeenCalledWith("greens", true);
    await expect(checkbox).toBeChecked();
    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(section).containerType !== "inline-size") return;
    try {
      section.style.width = "1280px";
      await expect(second.getBoundingClientRect().left).toBeGreaterThan(
        first.getBoundingClientRect().left,
      );
      section.style.width = "335px";
      await expect(second.getBoundingClientRect().top).toBeGreaterThanOrEqual(
        first.getBoundingClientRect().bottom,
      );
    } finally {
      section.style.removeProperty("width");
    }
  },
};

export const FocusSession: Story = {
  args: {
    focusSession: {
      durationSeconds: 1500,
      endAction: { label: "End session", onEnd: fn() },
      eyebrow: "Focus session · 25 minutes",
      pauseAction: { onChange: fn(), pauseLabel: "Pause session", resumeLabel: "Resume session" },
      paused: false,
      progressLabel: "Focus session elapsed",
      remainingLabel: "Time remaining",
      remainingSeconds: 1125,
      task: "Update the menu draft",
    },
    layout: "focus-session",
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { name: "18:45" })).toBeVisible();
    await expect(canvas.getByText("Focus session · 25 minutes")).toBeVisible();
    await expect(canvas.getByText("Time remaining · Update the menu draft")).toBeVisible();
    const progress = canvas.getByRole("progressbar", { name: "Focus session elapsed" });
    await expect(progress).toHaveAttribute("aria-valuenow", "25");
    await expect(canvas.getAllByRole("listitem")).toHaveLength(4);
    await userEvent.click(canvas.getByRole("button", { name: "Pause session" }));
    await expect(args.focusSession?.pauseAction?.onChange).toHaveBeenLastCalledWith(true);
    await userEvent.click(canvas.getByRole("button", { name: "Resume session" }));
    await expect(args.focusSession?.pauseAction?.onChange).toHaveBeenLastCalledWith(false);
    await userEvent.click(canvas.getByRole("button", { name: "End session" }));
    await expect(args.focusSession?.endAction?.onEnd).toHaveBeenCalledOnce();
  },
};
