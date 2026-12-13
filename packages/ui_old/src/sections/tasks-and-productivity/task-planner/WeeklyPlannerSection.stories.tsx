import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { WeeklyPlannerSection } from "./WeeklyPlannerSection";

const meta = {
  args: {
    currentDate: "2024-10-09",
    days: [
      {
        date: "2024-10-07",
        items: [{ completed: true, id: "supplier", title: "Supplier call" }],
        label: "Mon 7",
      },
      {
        date: "2024-10-08",
        items: [{ id: "rota", overdue: true, title: "Rota" }],
        label: "Tue 8",
      },
      {
        date: "2024-10-09",
        items: [
          { completed: true, id: "opens", time: "08:00", title: "Open the shutters" },
          { id: "greens", time: "09:00", title: "Order seasonal greens" },
          { id: "booking", time: "11:30", title: "Confirm Saturday booking" },
          { id: "menu", time: "15:00", title: "Update the menu draft" },
        ],
        label: "Wed 9",
      },
      {
        date: "2024-10-10",
        items: [{ id: "supper", time: "17:00", title: "Supper prep" }],
        label: "Thu 10",
      },
      { date: "2024-10-11", items: [], label: "Fri 11" },
    ],
    description: "A week of tasks and commitments.",
    eyebrow: "Private · owner only",
    title: "Weekly Planner",
  },
  component: WeeklyPlannerSection,
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-weekly-planner",
  parameters: { layout: "fullscreen", pageCanvas: true },
  tags: ["autodocs"],
  title: "UI Old/Sections/Tasks And Productivity/Task Planner/Weekly Planner Section",
} satisfies Meta<typeof WeeklyPlannerSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WeekOverview: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("heading", { level: 3 })).toHaveLength(5);
    await expect(canvas.getByText("Wed 9")).toHaveAttribute("aria-current", "date");
    await expect(canvas.getByText("Overdue")).toBeVisible();
    await expect(canvas.getByText("No tasks planned")).toBeVisible();
  },
};

export const CompactAgenda: Story = {
  args: { layout: "agenda" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Weekly Planner" })).toHaveAttribute(
      "data-layout",
      "agenda",
    );
    await expect(canvas.getByText("08:00")).toHaveAttribute("datetime", "08:00");
    await expect(canvas.getAllByText("Done")).toHaveLength(2);
  },
};
