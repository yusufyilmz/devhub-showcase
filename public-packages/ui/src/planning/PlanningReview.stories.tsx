import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { StoryGallery } from "../story-helpers/StoryGallery";
import {
  AvailabilitySpecimen,
  BoardPickupSpecimen,
  BoardReorderSpecimen,
  CalendarSpecimen,
  FitnessStatus,
  ThemeSpecimens,
} from "./PlanningReview.examples";

const meta = {
  decorators: [
    (Story) => (
      <div className="p-md">
        <Story />
      </div>
    ),
  ],
  id: "ui-planning-review",
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CalendarViews: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("radio", { name: "Month" }));
    await expect(canvas.getByRole("heading", { name: "December 2026" })).toBeVisible();
    await expect(canvas.getByText("2 more items in the day view")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: /^10,.*December$/ }));
    await userEvent.click(canvas.getByRole("radio", { name: "Week" }));
    await expect(
      canvas.getByRole("button", { name: "T 10, Thursday, 10 December" }),
    ).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(canvas.getByRole("radio", { name: "Day" }));
    await expect(canvas.getByRole("heading", { name: "Thursday, 10 Dec" })).toBeVisible();
  },
  render: () => <CalendarSpecimen />,
};

export const BoardPickup: Story = {
  play: async ({ canvas, userEvent }) => {
    const card = canvas.getByRole("article");
    await userEvent.click(canvas.getByRole("button", { name: "Show focus" }));
    await expect(card).toHaveAttribute("data-state", "focused");
    await userEvent.click(canvas.getByRole("button", { name: "Pick up card" }));
    await expect(card).toHaveAttribute("data-state", "moving");
    await userEvent.click(canvas.getByRole("button", { name: "Cancel pickup" }));
    await expect(card).toHaveAttribute("data-state", "focused");
  },
  render: () => <BoardPickupSpecimen />,
};

export const BoardReorder: Story = {
  play: async ({ canvas, userEvent }) => {
    const handle = canvas.getByRole("button", { name: "Reorder Confirm Friday booking" });
    handle.focus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getAllByRole("article")[0]).toHaveTextContent("Review availability");
    await expect(canvas.getByRole("status")).toHaveTextContent(
      "Confirm Friday booking moved to position 2 of 2.",
    );
    await waitFor(() => expect(handle).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Move Confirm Friday booking up" }));
    await expect(canvas.getAllByRole("article")[0]).toHaveTextContent("Confirm Friday booking");
  },
  render: () => <BoardReorderSpecimen />,
};

export const AvailabilityWindows: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Add hours" }));
    await expect(canvas.getByLabelText("End time 1")).toHaveValue("12:00");
    await expect(canvas.getByLabelText("Start time 2")).toHaveValue("13:00");
    await userEvent.click(canvas.getByRole("button", { name: "Remove window 2" }));
    await expect(canvas.queryByLabelText("Start time 2")).not.toBeInTheDocument();
    await expect(canvas.getByLabelText("Start time 1")).toHaveValue("09:00");
  },
  render: () => <AvailabilitySpecimen />,
};

export const ThemeLight: Story = {
  globals: { brand: "default", mode: "light", theme: "platform" },
  render: () => <ThemeSpecimens />,
};

export const ThemeDark: Story = {
  ...ThemeLight,
  globals: { brand: "default", mode: "dark", theme: "platform" },
};

export const Fitness: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const lunch = canvas.getByRole("button", { name: "View lunch" });
    await userEvent.click(lunch);
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog", { name: "Chicken & quinoa bowl" });
    await waitFor(() => expect(dialog).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(lunch).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Log 250 ml" }));
    await expect(canvas.getByRole("progressbar", { name: "Hydration" })).toHaveAttribute(
      "aria-valuenow",
      "50",
    );
  },
  render: () => <FitnessStatus />,
};

export const ReducedMotion: Story = {
  ...ThemeDark,
  globals: { ...ThemeDark.globals, motion: "reduced" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("progressbar", { name: "Daily progress" })).toHaveAttribute(
      "aria-valuenow",
      "15",
    );
    await expect(canvas.getByLabelText("End time 1")).toHaveAccessibleDescription(
      "End time must be after start time.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Log 250 ml" }));
    await expect(canvas.getByRole("progressbar", { name: "Hydration" })).toHaveAttribute(
      "aria-valuenow",
      "50",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Wed 9, Upper body" }));
    await expect(canvas.getByRole("button", { name: "Wed 9, Upper body" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{
        AvailabilityWindows,
        BoardPickup,
        BoardReorder,
        CalendarViews,
        default: meta,
        Fitness,
      }}
      wide
    />
  ),
};
