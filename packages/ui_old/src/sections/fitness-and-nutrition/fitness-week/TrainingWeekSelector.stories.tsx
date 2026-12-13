import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { TrainingWeekSelector, type TrainingWeekSelectorProps } from "./TrainingWeekSelector";

function SelectableWeek(args: TrainingWeekSelectorProps) {
  const [selectedId, setSelectedId] = useState(args.selectedId);
  return (
    <TrainingWeekSelector
      {...args}
      onSelect={(id) => {
        setSelectedId(id);
        args.onSelect(id);
      }}
      selectedId={selectedId}
    />
  );
}

const meta = {
  args: {
    days: [
      {
        activity: "Done",
        date: 7,
        id: "mon",
        label: "Monday, 7 December",
        shortLabel: "Mon",
        summary: "Monday’s plan is complete.",
      },
      { activity: "Leg day", date: 8, id: "tue", label: "Tuesday, 8 December", shortLabel: "Tue" },
      {
        activity: "Upper body",
        date: 9,
        id: "wed",
        label: "Wednesday, 9 December",
        shortLabel: "Wed",
        today: true,
      },
      {
        activity: "Rest",
        date: 10,
        id: "thu",
        label: "Thursday, 10 December",
        shortLabel: "Thu",
        summary: "Rest day",
      },
      {
        activity: "Full body",
        date: 11,
        id: "fri",
        label: "Friday, 11 December",
        shortLabel: "Fri",
      },
      { activity: "Walk", date: 12, id: "sat", label: "Saturday, 12 December", shortLabel: "Sat" },
      {
        activity: "Rest",
        date: 13,
        id: "sun",
        label: "Sunday, 13 December",
        shortLabel: "Sun",
        summary: "Rest day",
      },
    ],
    onSelect: fn(),
    selectedId: "wed",
    title: "Training week",
  },
  component: TrainingWeekSelector,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  globals: { brand: "default", mode: "dark", theme: "platform" },
  id: "ui-old-sections-training-week-selector",
  render: (args) => <SelectableWeek {...args} />,
  tags: ["autodocs"],
} satisfies Meta<typeof TrainingWeekSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SelectDay: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const today = canvas.getByRole("button", { name: /^Wednesday/ });
    const thursday = canvas.getByRole("button", { name: /^Thursday/ });
    await expect(canvas.getAllByRole("button")).toHaveLength(7);
    await expect(today).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(thursday);
    await expect(thursday).toHaveAttribute("aria-pressed", "true");
    await expect(today).toHaveAttribute("aria-current", "date");
    await expect(args.onSelect).toHaveBeenCalledWith("thu");
    await expect(canvas.getByRole("heading", { name: "Thursday, 10 December" })).toBeVisible();
  },
};

export const Monday: Story = { args: { selectedId: "mon" } };
export const Tuesday: Story = { args: { selectedId: "tue" } };
export const Wednesday: Story = { args: { selectedId: "wed" } };
export const Thursday: Story = { args: { selectedId: "thu" } };
export const Friday: Story = { args: { selectedId: "fri" } };
export const Saturday: Story = { args: { selectedId: "sat" } };
export const Sunday: Story = { args: { selectedId: "sun" } };
