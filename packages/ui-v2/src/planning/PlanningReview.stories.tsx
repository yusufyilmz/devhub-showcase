import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import {
  AvailabilitySpecimen,
  BoardPickupSpecimen,
  CalendarSpecimen,
  ThemeSpecimens,
} from "./PlanningReview.examples";

const meta = { id: "ui-v2-planning-review", parameters: { layout: "padded" } } satisfies Meta;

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
    await expect(canvas.getByRole("heading", { name: "Thursday, 10 December" })).toBeVisible();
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
  globals: { brand: "platform", mode: "light" },
  render: () => <ThemeSpecimens />,
};

export const ThemeDark: Story = {
  ...ThemeLight,
  globals: { brand: "platform", mode: "dark" },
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
